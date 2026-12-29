A canal starts at junction `1` and branches like a tree into `n` junctions. Junction `i > 1` is fed by `parent[i]`, and `parent[i] < i`.

The work is split into **runs**. A run starts at a junction `v` (its top) and goes **downstream**, into one branch at a time, until it stops at a junction `u` (its bottom), which may be `v` itself. It covers every junction on the way, both ends included, and may stop before the canal ends. **Every junction must be in exactly one run.**

One run costs `g[u] + s[u] * w[v]`: `w[v]` is the hours at the top, `g[u]` the fee and `s[u]` the rupees per hour at the bottom.

`g[u] + s[u] * w[v]`

**Find the smallest total cost of desilting the whole canal.**

Write the function `desiltCost(n, parent, w, s, g)` (in Python and C: `desilt_cost`) that returns it. The arrays are indexed from 1: `parent[i]` is given for `i ≥ 2`.
