Count the paths from the top-left block to the bottom-right block of a grid that has closed blocks.

The grid has `n` rows and `m` columns. In one step you move one block **right** or one block **down**. A block marked `#` is closed, and you cannot enter it. A block marked `.` is open.

**Return the number of different paths**, as its remainder when divided by `1000000007`, because the number can be very large.

Write the function `countWays(grid)` (in Python and C: `count_ways`) that returns this remainder.
