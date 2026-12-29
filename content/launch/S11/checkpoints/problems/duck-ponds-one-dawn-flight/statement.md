Find the smallest and the largest number of ducks pond `1` can have after dawn.

- `n` ponds are joined by `n - 1` channels, with exactly one way between any two ponds. Pond `i` now has `a[i]` ducks.
- At dawn each duck **either stays or flies over one channel** to a neighbouring pond. All ducks move at the same moment, and none flies over two channels.
- After dawn every pond `i` must hold at least `low[i]` and at most `high[i]` ducks.

Look at all ways to move that satisfy every pond. If no way exists, the answer is `-1`.

Write the function `pondRange(n, a, low, high, edges)` (in Python and C: `pond_range`). **Return the smallest and the largest number for pond `1`, or `-1`.**
