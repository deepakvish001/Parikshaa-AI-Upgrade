A school has two prefects, number `1` and number `2`. Each one rings the bell and also keeps an attendance register. The program has these two interfaces:

- `Ringer`: `int ring()` rings once and returns how many times this prefect has rung. `default String duty()` returns `"bell@"` followed by today's gate, a word the program reads from the input.
- `Keeper`: `boolean mark(int roll)` marks a roll number and returns `true` only if this prefect had not marked it before. `int present()` returns how many different rolls this prefect has marked. `default String duty()` returns `"register@"` followed by today's room, also read from the input.

**Write the class `Prefect`**, which implements both. Its `duty()` must return the two default duties joined by `+`, the bell duty first.

The program makes two prefects and uses each one both as a `Ringer` and as a `Keeper`.
