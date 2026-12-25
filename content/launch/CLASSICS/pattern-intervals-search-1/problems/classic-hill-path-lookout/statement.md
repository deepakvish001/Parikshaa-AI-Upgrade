The postman of Kotri walks a hill path with `n` stones, numbered `1` to `n` from the start. Stone `i` stands at height `height[i]`. The path goes up and down many times, and **two neighbouring stones never have the same height**.

He wants to rest at a **lookout stone**: a stone that is strictly higher than every stone next to it. Beyond both ends of the path the land drops away without limit, so the first and the last stone need to beat only their one neighbour.

**Find the number of any one lookout stone.** Measuring a stone is slow, so your function should read only `O(log n)` heights.

Write the function `peakStone(n, height)` (in Python and C: `peak_stone`) that returns the number (from 1) of one lookout stone.
