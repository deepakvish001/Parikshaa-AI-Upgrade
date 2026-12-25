A cargo yard has `n` junctions joined by `n − 1` lanes. Junction `1` is the gate, and there is exactly one route between any two junctions. Junction `i` for `i ≥ 2` has a lane to junction `parent[i]`, and `parent[i] < i`.

The security chief may post a guard at any junction. A guard at junction `v` costs `c[v]`. He can watch **at most `K`** of the lanes that touch `v`, and you choose which ones. **Every lane must be watched** by a guard standing at one of its two ends. A junction gets at most one guard.

**Find the smallest total cost.**

Write the function `minGuardCost(n, K, cost, parent)` (in Python and C: `min_guard_cost`) that returns it.
