Connect `n` lighthouses into a tree where lighthouse `i` has exactly `d_i` cables and the longest path has exactly `D` cables, or say that there is none.

- **Every socket must get a cable**: lighthouse `i` has `d_i` sockets.
- A cable joins two different lighthouses.
- The network must be a **tree**: exactly one path between any two lighthouses.
- The **longest path must have exactly `D` cables**.

Any correct network is accepted.

Write the function `cableTree(d, D)` (in Python and C: `cable_tree`). **Return the cables as pairs of lighthouses, or an empty list if it cannot be done.** In C it writes the ends into `eu` and `ev` and returns the number of cables (0 if none).
