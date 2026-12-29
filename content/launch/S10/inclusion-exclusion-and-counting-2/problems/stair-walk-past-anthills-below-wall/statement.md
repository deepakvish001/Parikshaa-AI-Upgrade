Count the walks over grid points `(x, y)` from `(0, 0)` to `(n, m)` that never go above the diagonal and avoid all anthills.

Each step goes either **east** (`x` grows by 1) or **north** (`y` grows by 1).

The walk may touch the diagonal but never cross it: **at every point, `y ≤ x`.** There are `k` anthills at given points, and the walk **must not pass through any of them**.

**Return the number of different walks,** modulo `1000000007`.

Write the function `countWalks(n, m, hills)` (in Python and C: `count_walks`).
