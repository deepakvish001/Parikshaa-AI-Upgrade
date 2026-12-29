Count the pairs of tents whose height difference is not more than their distance.

- There are `n` tents along a straight trail, numbered `1` to `n`, exactly 1 metre apart.
- Tent `i` is at height `h[i]` metres.
- Tents `i` and `j` can be joined by a rope when `|h[i] - h[j]| ≤ |i - j|`.
- Tents in the middle do not matter.

**Count the pairs of different tents that can be joined.** The pairs `(i, j)` and `(j, i)` are the same pair.

Write the function `countRopes(n, h)` (in Python and C: `count_ropes`).
