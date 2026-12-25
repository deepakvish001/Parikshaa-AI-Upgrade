A delta canal network has `n` junctions joined as a tree, junction `1` at the headworks and every other junction `i` joined to junction `parent[i]`. Each junction has a pond holding `water[i]` litres.

A pump crew working along the route from junction `u` to junction `v` can draw from every pond **on the route, and from every pond exactly one canal away from some junction of the route**. Process the queries in order:

- `1 w x`: the pond at junction `w` now holds `x` litres.
- `2 u v`: **print the total water the crew can draw from** on the route between `u` and `v`. Each pond counts once.

Write the function `waterNearRoute(n, parent, water, queries)` (in Python and C: `water_near_route`) that returns the answers of the type 2 queries in order.
