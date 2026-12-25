A delta canal network has `n` junctions joined as a tree, junction `1` at the headworks. The canal from junction `i` to junction `parent[i]` has water `depth[i]` centimetres deep.

A survey boat that needs `d` centimetres of water is taken along the only route from junction `u` to junction `v`. It can float through a canal only if the canal's depth is at least `d`; the other canals must be crossed on a cart. **For each query `(u, v, d)`, print the largest number of canals in a row, along the route, that the boat can float through.**

Write the function `longestStretch(n, parent, depth, queries)` (in Python and C: `longest_stretch`) that returns the answers in order.
