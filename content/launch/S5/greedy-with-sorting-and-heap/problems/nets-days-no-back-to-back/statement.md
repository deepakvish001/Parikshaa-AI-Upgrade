Pick exactly `k` days, no two next to each other, with the largest total of points.

There are `n` days, and day `i` is worth `a[i]` points. `k` is at most `(n + 1) / 2` rounded down, so a choice always exists. Days with equal points can be swapped freely.

There are `t` seasons. **For each, print the largest total of `k` days with no two adjacent.**

Write `bestPoints(a, k)` (in Python and C: `best_points`). With up to `10^5` days and `k` up to `5·10^4`, a table over days and count picked is too slow. The total can pass `2^31`: use 64-bit integers.
