The paths of a hill district start at the post office village, and from each village at most two paths go on, left and right. A postman serves the villages in a fixed order: for each village, first **every village along its left path**, then the village itself, then every village along its right path. Every village has its own number.

Village heads keep calling. Each asks: "Which village will be served right after `x`?" **Answer every call.** If `x` is served last, answer `-1`.

Write the function `nextVillages(root, queries)` (in Python and C: `next_villages`) that returns one answer for every query, in the same order. `root` is the top node; the tree is already built for you from the input.
