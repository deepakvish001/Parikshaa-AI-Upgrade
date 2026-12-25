A sanctuary has `n` ponds joined by `n - 1` channels, so that there is exactly one way between any two ponds. Pond `i` now has `a[i]` ducks.

At dawn each duck **either stays or flies over one channel** to a neighbouring pond. All ducks move at the same moment, and no duck flies over two channels.

The head warden wants pond `i` to hold at least `low[i]` and at most `high[i]` ducks after dawn, for every pond. The visitors' hide is at pond `1`.

**Over all ways to move that satisfy every pond, find the smallest and the largest number of ducks pond `1` can end with.** If no way exists, the answer is `-1`.

Write the function `pondRange(n, a, low, high, edges)` (in Python and C: `pond_range`).
