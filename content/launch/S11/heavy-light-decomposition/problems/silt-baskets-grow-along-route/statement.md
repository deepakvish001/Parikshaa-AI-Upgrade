A delta canal network has `n` sluice gates joined as a tree, gate `1` at the headworks and every other gate `i` joined to gate `parent[i]`. All gate yards are empty of silt at first.

A dredger travels from gate `u` to gate `v` along the only route. It leaves `s` baskets of silt at gate `u`, `s + 1` baskets at the next gate, `s + 2` at the one after, and so on, one more at every step, up to and including gate `v`. Process the queries in order:

- `1 u v s`: a dredger makes this trip.
- `2 u v`: **print the total baskets lying at the gates on the route** between `u` and `v`.
- `3 u`: **print the total baskets lying in the subtree of `u`**: gate `u` and all gates below it, away from the headworks.

Write the function `siltBaskets(n, parent, queries)` (in Python and C: `silt_baskets`) that returns the answers of the queries of types 2 and 3 in order.
