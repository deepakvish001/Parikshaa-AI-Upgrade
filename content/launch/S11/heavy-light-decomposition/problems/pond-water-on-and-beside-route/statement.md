`n` junctions form a tree, junction `1` at the headworks and every other junction `i` joined to `parent[i]`. Junction `i` has a pond with `water[i]` litres.

A crew working along the route from `u` to `v` can draw from every pond **on the route, and from every pond exactly one canal away from some junction of the route**. Queries:

- `1 w x`: the pond at `w` now holds `x` litres.
- `2 u v`: **print the total water the crew can draw from** for the route between `u` and `v`. Each pond counts once.

Write the function `waterNearRoute(n, parent, water, queries)` (in Python and C: `water_near_route`) that returns the answers of the type 2 queries in order.
