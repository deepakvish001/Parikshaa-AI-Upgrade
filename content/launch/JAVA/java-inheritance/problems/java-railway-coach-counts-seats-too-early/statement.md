Write `Coach`, `SleeperCoach`, `ChairCoach` and `Yard`. The `Coach` constructor records the seat count by calling `capacity()`, so subclasses answer even before their own fields are ready.

- `Coach(int rows)`: store `rows` in a field, then `capacity()` in the field `int first`, never changed later.
- `Coach.capacity()` is `rows * 4`.
- `SleeperCoach(int rows, int berths) extends Coach` has `int side = 6;` (not `final`, set at its declaration) and a field `berths` set by its constructor. Capacity: `rows * side + berths`.
- `ChairCoach(int rows, int removed) extends Coach` has a field `removed` set by its constructor. Capacity: `rows * 5 - removed`.
- `change(int x)` rewrites `berths` or `removed`; nothing for a plain coach.
- `Yard`: `add(Coach c)`, `Coach get(int i)` (from 1), `void change(int i, int x)` and `long gained()`, the sum of `capacity() - first` over all coaches.
