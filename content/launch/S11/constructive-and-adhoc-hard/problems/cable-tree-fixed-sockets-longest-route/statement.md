There are `n` lighthouses on a chain of islands. Lighthouse `i` has `d_i` sockets, and **every socket must get a cable**. A cable joins two different lighthouses.

The network must be a **tree**: exactly one path between any two lighthouses.

A message is slowest between the two lighthouses that are farthest apart. The chief keeper wants that **longest path to have exactly `D` cables**.

**Print such a network, or say that there is none.** Any correct network is accepted.

Write the function `cableTree(d, D)` (in Python and C: `cable_tree`) that returns the cables as pairs of lighthouses, or an empty list if it cannot be done. In C it writes the ends into `eu` and `ev` and returns the number of cables (0 if none).
