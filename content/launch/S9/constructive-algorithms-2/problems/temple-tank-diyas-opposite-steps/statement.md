**Find the fewest moves that make the target pattern, and give a plan with that many moves, or say that it cannot be done.** Any valid plan is accepted.

- There are `n` spots, numbered `0` to `n - 1` clockwise; after `n - 1` comes `0`. There are `m` diyas on the spots, and several may share a spot.
- One **move** takes two different diyas: one goes **one spot clockwise** and the other **one spot anticlockwise**.
- The spots listed in `b` must hold the diyas at the end: a spot listed several times gets that many. It does not matter which diya ends where.
- A plan is at most `m` lines `(i, j, s)`: repeat the move `s` times with diya `i` going clockwise and diya `j` anticlockwise.

Write the function `diyaMoves(n, a, b)` (in Python and C: `diya_moves`). Diya `i` (counting from 1) starts at the `i`-th number of `a`.
