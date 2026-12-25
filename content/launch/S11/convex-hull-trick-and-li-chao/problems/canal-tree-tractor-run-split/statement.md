A canal starts at junction `1`, the headworks, and branches like a tree into `n` junctions. Junction `i > 1` is fed by junction `parent[i]`, and `parent[i] < i`. Every junction must be desilted.

The work is split into **runs**. A run starts at some junction `v` (its top) and keeps going **downstream**, into one branch at a time, until it stops at a junction `u` (its bottom). It covers every junction on the way, both ends included, and `u` may be `v` itself. A run may stop before the canal ends. **Every junction must be in exactly one run.**

The canal gate at the top decides how long the tractor works: `w[v]` hours. The tractor comes from the shed at the bottom, which charges a fee `g[u]` and `s[u]` rupees per hour. So one run costs

`g[u] + s[u] * w[v]`

**Find the smallest total cost of desilting the whole canal.**

Write the function `desiltCost(n, parent, w, s, g)` (in Python and C: `desilt_cost`) that returns it. The arrays are indexed from 1: `parent[i]` is given for `i ≥ 2`.
