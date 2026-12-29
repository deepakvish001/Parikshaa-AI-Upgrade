Find any stone that is strictly higher than its neighbours. A path has `n` stones, numbered `1` to `n` from the start, and stone `i` stands at height `height[i]`. **Two neighbouring stones never have the same height**.

A **lookout stone** is strictly higher than every stone next to it. Beyond both ends of the path the land drops away without limit, so the first and the last stone need to beat only their one neighbour.

**Find the number of any one lookout stone.** Measuring a stone is slow, so your function should read only `O(log n)` heights.

Write the function `peakStone(n, height)` (in Python and C: `peak_stone`) that returns the number (from 1) of one lookout stone.
