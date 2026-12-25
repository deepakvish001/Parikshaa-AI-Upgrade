Harpreet has a row of `n` plots on her farm. A sensor gives the soil moisture of each plot, from left to right. She wants to sow a crop on a **strip**: some plots that stand side by side. A strip is only as good as its driest plot, so the **score** of a strip is the smallest moisture in it.

She has not yet decided how wide the strip will be. **For every width `k` from 1 to `n`, find the largest score that a strip of exactly `k` plots can have.**

Write the function `bestStrips(moisture)` (in Python and C: `best_strips`) that returns these `n` scores, for width 1, 2, ..., n.
