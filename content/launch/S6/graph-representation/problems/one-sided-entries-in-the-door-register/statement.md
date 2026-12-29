**Find the number of doubtful pairs of rooms, and the room that is in the most doubtful pairs.** If several rooms tie, take the smallest number. If there is no doubtful pair, the room is `0`.

- A register has `n` lines of `n` characters. Character `j` of line `i` is `1` if you can go from room `i` to room `j`, and `0` if not. A room's entry for itself is always `0`.
- A pair of rooms is **doubtful** if it is written in one direction but not in the other.

Write `registerCheck(n, rows)` (in Python and C: `register_check`) that returns the two numbers.
