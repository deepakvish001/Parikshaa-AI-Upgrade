For every `k` readings in a row, find the smallest gap between neighbours after sorting, and how many gaps equal it.

- The input is `n` meter readings `a_1, a_2, ..., a_n`.
- The groups are positions `1` to `k`, then `2` to `k + 1`, and so on.
- Sort the `k` readings of a group (equal readings stay as separate entries).
- Take the differences of entries next to each other. That gives `k - 1` differences.

**For every group, give the smallest of these differences, and how many of the `k - 1` differences equal it.**

Write the function `closestReadings(a, k)` (in Python and C: `closest_readings`) that returns one pair for each group.
