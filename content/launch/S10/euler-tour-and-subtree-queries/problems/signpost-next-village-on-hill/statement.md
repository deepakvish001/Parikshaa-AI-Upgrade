For each query, find the next village on the way from `u` to `t`.

- `n` villages are joined by `n - 1` roads, with one way between any two.
- Every village `v` other than `1` has a road to its upper village `parent[v]`, one step closer to village `1`.

**For every query `(u, t)`, find the first village reached after leaving `u` on the way to `t`.** If `u` and `t` are the same village, the answer is `u`.

Write the function `nextVillages(n, parent, queries)` (in Python and C: `next_villages`) that returns one village for every query.
