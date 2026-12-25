There are `n` islands joined by `n - 1` sea routes, so there is exactly one path between any two. A water boat has a tank of `C` litres.

Island `i` has a number `d[i]`. If `d[i] > 0`, the island has a spring: the boat takes `d[i]` litres, but stops when the tank is full. If `d[i] < 0`, the island has a village: the boat gives it `-d[i]` litres, or everything it has if that is less.

Handle `q` operations in order:

- `1 u v w`: the boat starts at island `u` with `w` litres and sails the path to island `v`. It serves every island on the path once, in path order, including `u` and `v`. **Find how many litres are left.** This changes nothing.
- `2 i x`: from now on `d[i] = x`.

Write the function `tankLevels(n, C, d, routes, ops)` (in Python and C: `tank_levels`) that returns the answers of the operations of type 1.
