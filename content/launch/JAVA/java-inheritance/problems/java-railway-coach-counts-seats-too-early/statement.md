In a railway yard a coach writes its number of seats in a register **at the very moment the `Coach` constructor runs**, by calling `capacity()`. Subclasses answer that call with their own method, even though their own fields are not ready yet.

**Write `Coach`, `SleeperCoach`, `ChairCoach` and `Yard`.**
- `Coach(int rows)` stores `rows` in a field, then stores `capacity()` in the field `int first`. It is never changed later.
- `Coach.capacity()` is `rows * 4`.
- `SleeperCoach(int rows, int berths) extends Coach` has a field `int side = 6;` (not `final`, set at its declaration) and a field `berths` set by its constructor. Capacity: `rows * side + berths`.
- `ChairCoach(int rows, int removed) extends Coach` has a field `removed` set by its constructor. Capacity: `rows * 5 - removed`.
- `change(int x)` rewrites `berths` or `removed`; it does nothing for a plain coach.
- `Yard` has `add(Coach c)`, `Coach get(int i)` (numbered from 1), `void change(int i, int x)` and `long gained()`, the sum of `capacity() - first` over all coaches.
