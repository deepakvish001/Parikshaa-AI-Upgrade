Find the lexicographically smallest order of stones that makes exactly `q` running totals even.

- Stones of `1, 2, ..., n` kilos, one each, are put on a pan one at a time.
- After each stone the total on the pan is written down.
- **Exactly `q`** of the `n` totals must be even.

**Return the lexicographically smallest such order** (compare the first stone, then the second, and so on; the smaller weight wins). If none works, return only `-1`.

Write the function `stoneOrder(n, q)` (in Python and C: `stone_order`).
