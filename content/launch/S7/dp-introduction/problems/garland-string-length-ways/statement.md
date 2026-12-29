Count the ordered ways to make exactly `n` from pieces whose sizes lie in a range.

A garland needs exactly `n` marigolds in a line. You make it by joining short ready strings end to end. You have strings of every size from `lo` to `hi` flowers, as many of each size as you want.

Two ways are different if the list of string sizes, read from left to right, is different. If exactly `n` flowers cannot be made, the count is `0`.

**Return the number of ways, modulo `1000000007`.**

Write the function `garlandWays(n, lo, hi)` (in Python and C: `garland_ways`) that returns this count.
