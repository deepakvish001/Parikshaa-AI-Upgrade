A build server runs `n` repeating jobs. Job `i` first runs at minute `a[i]`, and then again every `p[i]` minutes, forever: at `a[i]`, `a[i] + p[i]`, `a[i] + 2 * p[i]`, and so on.

Two jobs **collide** if there is at least one minute at which both of them run.

**Find the number of pairs of jobs `(i, j)` with `i < j` that collide.**

Write the function `collidingPairs(p, a)` (in Python and C: `colliding_pairs`) that returns this number.
