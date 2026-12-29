Count the pairs of repeating jobs that run in the same minute at least once.

- There are `n` jobs.
- Job `i` first runs at minute `a[i]`, and then every `p[i]` minutes, forever: at `a[i]`, `a[i] + p[i]`, `a[i] + 2 * p[i]`, and so on.
- Two jobs **collide** if there is at least one minute at which both of them run.

**Return the number of pairs `(i, j)` with `i < j` that collide.**

Write the function `collidingPairs(p, a)` (in Python and C: `colliding_pairs`).
