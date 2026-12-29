`n` sluice gates form a tree, gate `1` at the headworks and every other gate `i` joined to `parent[i]`. All yards are empty at first.

A dredger travels from gate `u` to gate `v` along the only route. It leaves `s` baskets of silt at gate `u`, `s + 1` at the next gate, `s + 2` at the one after, and so on, one more at every step, up to and including `v`. Queries:

- `1 u v s`: a dredger makes this trip.
- `2 u v`: **print the total baskets at the gates on the route** between `u` and `v`.
- `3 u`: **print the total baskets in the subtree of `u`**: gate `u` and all gates below it, away from the headworks.

Write the function `siltBaskets(n, parent, queries)` (in Python and C: `silt_baskets`) that returns the answers of the queries of types 2 and 3 in order.
