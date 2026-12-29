Find the cheapest set of guards that watches every lane of a tree, when one guard can watch only `K` lanes.

There are `n` junctions joined by `n − 1` lanes. Junction `1` is the gate, and there is exactly one route between any two junctions. Junction `i` for `i ≥ 2` has a lane to junction `parent[i]`, and `parent[i] < i`.

A guard at junction `v` costs `c[v]`. The guard can watch **at most `K`** of the lanes that touch `v`, and you choose which. **Every lane must be watched** by a guard at one of its two ends. A junction gets at most one guard.

**Return the smallest total cost.**

Write the function `minGuardCost(n, K, cost, parent)` (in Python and C: `min_guard_cost`).
