On a tree of `n` chambers, report the load a bee has after walking a path, while chamber values change.

- The chambers are joined by `n − 1` passages, with exactly one simple path between any two.
- A bee carries between `0` and `c` units. Every chamber has a number `a[v]`. On entering `v` with load `x`, her load becomes `x + a[v]`, but never above `c` (the rest is spilt) or below `0`.

There are `q` operations, in order:

- `1 v d`: the number of chamber `v` changes to `d`.
- `2 u v x`: the bee starts with load `x` just outside `u` and walks to `v`, visiting every chamber of the path once, `u` first and `v` last. **What is her load after chamber `v`?**

A walk changes nothing.

Write the function `foragerLoads(n, c, a, edges, ops)` (in Python and C: `forager_loads`). **For operations of type 2, return the answers in order.**
