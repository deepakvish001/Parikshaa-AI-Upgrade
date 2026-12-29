`n` shelves stand in a row, numbered `1` to `n`, and shelf `i` holds one file sealed in year `y[i]`. A visitor with a pass of year `Y` may read a file only if `y[i] ≤ Y`. A **reach** `D` around shelf `p` means all shelves from `p - D` to `p + D` that exist.

**For each of `q` visitors, who start at shelf `p` and want `k` files, find the smallest reach `D` that contains at least `k` files they may read, or `-1` if the corridor has fewer than `k` such files.**

Write the function `walkDistance(n, y, q, p, year, k)` (in Python and C: `walk_distance`) that returns the answers in order. `year[i]` is the pass year `Y` of visitor `i`.
