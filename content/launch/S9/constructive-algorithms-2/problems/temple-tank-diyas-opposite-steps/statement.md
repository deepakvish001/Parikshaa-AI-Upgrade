Round the temple tank there are `n` spots, numbered `0` to `n - 1` clockwise. After spot `n - 1` comes spot `0` again. There are `m` diyas (lamps) on the spots. Several diyas may share a spot.

The priest allows one kind of **move**: two children lift two different diyas at the same time. One diya goes **one spot clockwise** and the other goes **one spot anticlockwise**.

For the evening prayer, the spots listed in `b` must hold the diyas: a spot listed several times gets that many. It does not matter which diya ends where.

**Find the fewest moves that make this pattern, and give a plan with that many moves, or say that it cannot be done.** A plan is a list of lines `(i, j, s)`: repeat the move `s` times with diya `i` going clockwise and diya `j` going anticlockwise. Use at most `m` lines. Any valid plan is accepted.

Write the function `diyaMoves(n, a, b)` (in Python and C: `diya_moves`). Diya `i` (counting from 1) starts at the `i`-th number of `a`.
