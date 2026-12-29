Count the ways to hop from the top-left patch of a grid to the bottom-right patch.

The grid has `n` rows and `m` columns. A patch is dry `.` or muddy `#`. In **one hop** you move `1` to `jump` patches straight **right** or straight **down**. You may hop **over** muddy patches, but you must **land** on a dry one.

Two ways are different if the sequences of patches you land on differ. If the first or the last patch is muddy, or no way exists, the count is `0`.

**Return the number of ways, modulo `1000000007`.**

Write the function `countRoutes(farm, jump)` (in Python and C: `count_routes`) that returns the count.
