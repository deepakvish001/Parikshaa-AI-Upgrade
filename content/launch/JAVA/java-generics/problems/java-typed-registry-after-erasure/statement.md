The office of a village fair keeps records of many types under names. A record is found by its **name and its declared type** together, so `gate` as `Integer` and `gate` as `String` are two records.

**Write the class `Registry`.**

- `<T> boolean put(String name, Class<T> type, T value)` stores the value. It returns `true` if it replaced a record with the same name and type.
- `<T> T get(String name, Class<T> type)` returns that record's value, or `null` if there is none.
- `boolean remove(String name, Class<?> type)` deletes that record and tells whether it existed.
- `int countOf(Class<?> type)` counts the records whose **value** is an instance of `type`, whatever type they were declared with.

A careless caller may use a raw `Class`, so that the compiler does not check the value. `put` must then throw `ClassCastException` and change nothing.

The program around the class is written for you. It uses the types `Integer`, `Number`, `String` and `List`. At run time a list of words and a list of numbers have the same type, `List`.
