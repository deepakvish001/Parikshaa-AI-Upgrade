**Count the sellable stretches.**

- There are `n` cycles in a row. Cycle `i` has colour `c[i]`.
- From a stretch of neighbouring cycles, again and again you take out two cycles that are now next to each other and have different colours.
- The cycles left behind move together, so new cycles can become neighbours.
- A stretch is **sellable** if, with a good choice of pairs, every cycle of it is taken out.
- A stretch is given by its first and last position `l ≤ r`; two stretches at different positions are counted separately, even if they look the same.

Write the function `countSellable(n, c)` (in Python and C: `count_sellable`).
