Write the class `Prefect`, which implements both `Ringer` and `Keeper`.

- `Ringer`: `int ring()` rings once and returns how many times this prefect has rung. `default String duty()` returns `"bell@"` followed by today's gate (a word the program reads).
- `Keeper`: `boolean mark(int roll)` marks a roll number and returns `true` only if this prefect had not marked it before. `int present()` returns how many different rolls this prefect has marked. `default String duty()` returns `"register@"` followed by today's room (also read).

Its `duty()` must return the two default duties joined by `+`, the bell duty first.

The program makes two prefects, number `1` and `2`, and uses each both as a `Ringer` and as a `Keeper`.
