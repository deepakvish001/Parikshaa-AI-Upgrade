A water meter on the village main pipe is read once every hour, giving `n` readings `a_1, a_2, ..., a_n`. An inspector looks at every group of `k` readings in a row: hours `1` to `k`, then `2` to `k + 1`, and so on.

For one group, he writes its `k` readings in sorted order (equal readings stay as separate entries). Then he takes the differences of entries that are next to each other, which gives `k - 1` differences.

**For every group, give the smallest of these differences, and how many of the `k - 1` differences are equal to it.**

Write the function `closestReadings(a, k)` (in Python and C: `closest_readings`) that returns one pair for each group.
