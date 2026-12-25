The school has `n` rooms and a **door register**: `n` lines of `n` characters. Character `j` of line `i` is `1` if the register says "you can go from room `i` to room `j`", and `0` if not. A room's entry for itself is always `0`.

Every door works both ways, so the register should agree. A pair of rooms is **doubtful** if it is written in one direction but not in the other. A pair written in both directions, or in neither, is fine.

**Find the number of doubtful pairs, and the room that is in the most doubtful pairs.** If several rooms tie, take the smallest number. If there is no doubtful pair, the room is `0`.

Write the function `registerCheck(n, rows)` (in Python and C: `register_check`) that returns the two numbers.
