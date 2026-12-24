The roads of a taluka form a binary tree of bus stands. Every stand has its own number, and each road joins a stand with its parent.

Two buses run today. The first goes from stand `a` to stand `b`, the second from stand `c` to stand `d`. Each takes the only way that uses no road twice. The road contractor wants to know which roads get worn by **both** buses.

**Count the roads that lie on both ways.** The direction of travel does not matter.

Write the function `sharedRoads(root, a, b, c, d)` (in Python and C: `shared_roads`) that returns this count.
