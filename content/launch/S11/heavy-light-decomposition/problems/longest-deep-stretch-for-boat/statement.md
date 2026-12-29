`n` junctions form a tree, junction `1` at the headworks. The canal from junction `i` to `parent[i]` has water `depth[i]` centimetres deep.

A boat that needs `d` centimetres of water is taken along the only route from `u` to `v`. It can float through a canal only if the depth is at least `d`.

**For each query `(u, v, d)`, print the largest number of canals in a row, along the route, that the boat can float through.**

Write the function `longestStretch(n, parent, depth, queries)` (in Python and C: `longest_stretch`) that returns the answers in order.
