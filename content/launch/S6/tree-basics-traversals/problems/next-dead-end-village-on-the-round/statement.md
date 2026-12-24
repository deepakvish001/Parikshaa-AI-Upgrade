The paths of a hill district start at the post office village, and from each village at most two paths go on, left and right. A postman serves the villages in a fixed order: for each village, first **every village along its left path**, then the village itself, then every village along its right path. Every village has its own number.

A village with no path going on is a **dead end**. Only dead ends have a tea stall where the postman can rest. Village heads keep calling. Each asks: "After village `x` is served, where does the postman rest next?" **For every call, give the first dead end served after `x`.** The village `x` itself does not count, even if it is a dead end. If no dead end comes later, answer `-1`.

Write the function `nextDeadEnds(root, queries)` (in Python and C: `next_dead_ends`) that returns one answer for every query, in the same order. `root` is the top node; the tree is already built for you from the input.
