A long corridor of the State Archive has `n` shelves in a row, numbered `1` to `n`. Shelf `i` holds one file sealed in the year `y[i]`. A visitor with a pass of year `Y` may read a file only if `y[i] ≤ Y`.

There are `q` visitors, each on their own. A visitor starts at shelf `p` and wants to read `k` files. From shelf `p` they may walk both ways. A **reach** `D` means all shelves from `p - D` to `p + D` that exist.

**For every visitor, find the smallest reach `D` that contains at least `k` files they may read, or `-1` if the corridor has fewer than `k` such files.**

Write the function `walkDistance(n, y, q, p, year, k)` (in Python and C: `walk_distance`) that returns the answers in order. `year[i]` is the pass year `Y` of visitor `i`.
