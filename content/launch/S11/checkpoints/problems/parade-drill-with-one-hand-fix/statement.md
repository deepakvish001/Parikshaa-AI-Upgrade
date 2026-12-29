Find for how many cadets `i` the row can reach `b` when `i` is the one cadet set by hand, and the smallest such `i`.

- `n` cadets stand in a row, each facing one of `m` marks, numbered `0` to `m − 1` around a circle. After mark `m − 1` comes `0`.
- The one command: pick a cadet `j` with a neighbour on both sides (`2 ≤ j ≤ n − 1`). Cadet `j` turns **2 marks back**; cadets `j − 1` and `j + 1` each turn **1 mark forward**. It may be used any number of times.
- The cadets face `a` and must face `b`.
- Besides commands, **exactly one cadet is set by hand** to any mark (also the one he already has).

Write the function `countCadets(n, m, a, b)` (in Python and C: `count_cadets`). **Return the count and the smallest such `i`.**
