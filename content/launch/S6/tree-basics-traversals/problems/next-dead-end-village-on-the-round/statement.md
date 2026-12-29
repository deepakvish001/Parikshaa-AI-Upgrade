For every query `x`, find the first dead end (leaf) served after village `x` in a binary tree of villages.

- From each village go at most a left path and a right path.
- The serving order is: for each village, first **every village along its left path**, then the village itself, then every village along its right path.
- Every village has its own number.
- A village with no path going on is a **dead end**.

**For every query, give the first dead end served after `x`.** `x` itself does not count, even if it is a dead end. If no dead end comes later, answer `-1`.

Write the function `nextDeadEnds(root, queries)` (in Python and C: `next_dead_ends`) that returns one answer per query, in the same order. `root` is the top node; the tree is already built for you from the input.
