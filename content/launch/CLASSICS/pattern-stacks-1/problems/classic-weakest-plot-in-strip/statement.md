For every strip width, find the best possible smallest value in a strip. There are `n` plots in a row, each with a soil moisture. A **strip** is some plots that stand side by side. Its **score** is the smallest moisture in it.

**For every width `k` from 1 to `n`, find the largest score that a strip of exactly `k` plots can have.**

Write the function `bestStrips(moisture)` (in Python and C: `best_strips`) that returns these `n` scores, for width 1, 2, ..., n.
