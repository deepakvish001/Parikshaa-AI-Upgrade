A large hive has `n` chambers joined by `n − 1` passages, so there is exactly one simple path between any two chambers. A forager bee can carry between `0` and `c` units of nectar.

Every chamber has a number `a[v]`. When the bee enters chamber `v` with load `x`, her load becomes `x + a[v]`. But a load can never go above `c` (the rest is spilt) or below `0` (she has nothing more to give).

You get `q` operations, in order:

- `1 v d`: the number of chamber `v` changes to `d`.
- `2 u v x`: the bee starts with load `x` just outside chamber `u` and walks the path from `u` to `v`. She visits every chamber of the path once, `u` first and `v` last. **What load does she have after chamber `v`?**

A walk changes nothing in the hive.

Write the function `foragerLoads(n, c, a, edges, ops)` (in Python and C: `forager_loads`) that returns the answers of all operations of type 2, in order.
