A bicycle shop has `n` cycles in a row. Cycle `i` has colour `c[i]`. A school wants to buy a stretch of neighbouring cycles, and it buys them only in **mixed pairs**: two cycles of different colours.

The sale of a stretch goes like this. Again and again, the shopkeeper takes out two cycles that are now next to each other and have different colours. The cycles left behind move together, so new cycles can become neighbours. A stretch is **sellable** if, with a good choice of pairs, every cycle of it gets sold.

**Count the sellable stretches.** A stretch is given by its first and last position `l ≤ r`; two stretches at different positions are counted separately, even if they look the same.

Write the function `countSellable(n, c)` (in Python and C: `count_sellable`).
