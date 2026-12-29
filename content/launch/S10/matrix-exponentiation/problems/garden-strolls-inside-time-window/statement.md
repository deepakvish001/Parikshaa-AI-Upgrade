For each query, count the walks from garden `s` to garden `t` that last between `lo` and `hi` minutes.

There are `k` gardens joined by one-way lanes. `ways[i][j]` is the number of different lanes from garden `i` to garden `j` (possibly back to itself). Walking any lane takes exactly 1 minute, without stopping.

A query `s t lo hi` asks for walks that start at `s`, last at least `lo` and at most `hi` minutes, and end at `t`.

**For every query, return the number of different walks modulo `1000000007`.** Two walks differ if they have a different length or use a different lane at some minute. A walk of 0 minutes exists only when `s = t`.

Write the function `windowWalks(ways, queries)` (in Python and C: `window_walks`) that returns the answers in order.
