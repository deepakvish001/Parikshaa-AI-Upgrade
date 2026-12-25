For Dussehra, a flower seller must make a garland with exactly `n` marigolds in a line. He makes it by joining short ready strings end to end. He has ready strings of every size from `lo` to `hi` flowers, as many of each size as he wants.

**Count the different garlands he can build.** Two ways are different if the list of string sizes, read from left to right, is different. Return the count modulo `1000000007`. If exactly `n` flowers cannot be made, the count is `0`.

Write the function `garlandWays(n, lo, hi)` (in Python and C: `garland_ways`) that returns this count.
