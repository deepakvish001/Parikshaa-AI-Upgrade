A farm path has `n` lamps in a row, numbered `1` to `n` from the farmhouse. All are off in the evening. Then they are switched on one at a time: at step `k` the lamp `order[k]` is switched on. Every lamp is switched on exactly once.

A moment is **neat** if, right after a step, the lamps that are on are exactly the first few lamps: `1, 2, ..., k` with no gap.

**Count the neat moments.**

Write the function `countMoments(n, order)` (in Python and C: `count_moments`).
