Count the roads of a binary tree that lie on both of two bus routes.

- Every stand has its own number, and each road joins a stand with its parent.
- The first bus goes from stand `a` to stand `b`, the second from stand `c` to stand `d`.
- Each takes the only way that uses no road twice.
- The direction of travel does not matter.

**Return the number of roads that lie on both ways.**

Write the function `sharedRoads(root, a, b, c, d)` (in Python and C: `shared_roads`) that returns this count.
