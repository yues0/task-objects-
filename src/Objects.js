/**
 * 1. Обновление данных о человеке
 */
export function personUpdate(data) {
    // Если женщина, удаляем свойство age (если оно есть)
    if (data.gender === 'female') {
        delete data.age;
    }

    // Если мужчина, проверяем наличие income, если нет — добавляем 100000
    if (data.gender === 'male') {
        if (!('income' in data)) {
            data.income = 100000;
        }
    }

    return data;
}

/**
 * 2. Получение списка названий полей из трех объектов
 */
export function objectFieldsList(obj1, obj2, obj3) {
    // Собираем все ключи из трех объектов в один массив с помощью Set (чтобы убрать дубликаты)
    const allKeys = new Set([
        ...Object.keys(obj1),
        ...Object.keys(obj2),
        ...Object.keys(obj3),
    ]);

    // Преобразуем Set обратно в массив и сортируем по алфавиту
    return Array.from(allKeys).sort();
}

/**
 * 3. Клонирование объекта с добавлением id и учетом вложенности
 */
export function objectClone(obj, count) {
    const result = [];

    // Создаем ровно count клонов
    for (let i = 0; i < count; i++) {
        // Глубокое клонирование объекта (работает и для вложенных объектов)
        const clone = JSON.parse(JSON.stringify(obj));

        // ВАЖНО: Судя по тестам, id должен начинаться с 0
        clone.id = i;

        result.push(clone);
    }

    return result;
}
