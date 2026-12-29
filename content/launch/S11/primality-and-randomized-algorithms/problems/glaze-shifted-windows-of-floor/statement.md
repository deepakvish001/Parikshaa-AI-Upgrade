You are given a box pattern of `m` glaze numbers and a row of `n` tiles. **Count the matching parts of the row.**

- A part is `m` neighbouring tiles.
- It **matches** if, for some whole number `d`, its tiles can be rearranged into the pattern with `d` added to every glaze number. `d` can be positive, negative or zero.
- The order of tiles does not matter, but the number of tiles of each glaze does.
- Different starting places are counted separately, and each part may use its own `d`.

Write the function `countShifted(pattern, row)` (in Python and C: `count_shifted`).
