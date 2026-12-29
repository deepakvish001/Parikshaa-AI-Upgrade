Write the class `Registry`, where a record is found by its **name and declared type** together: `gate` as `Integer` and `gate` as `String` are two records.

- `<T> boolean put(String name, Class<T> type, T value)`: store the value. Return `true` if it replaced a record with the same name and type.
- `<T> T get(String name, Class<T> type)`: that record's value, or `null`.
- `boolean remove(String name, Class<?> type)`: delete that record and tell whether it existed.
- `int countOf(Class<?> type)`: records whose **value** is an instance of `type`, whatever their declared type.

A careless caller may use a raw `Class`, so the compiler does not check the value. `put` must then throw `ClassCastException` and change nothing.

The program uses `Integer`, `Number`, `String` and `List`. At run time a list of words and a list of numbers have the same type, `List`.
