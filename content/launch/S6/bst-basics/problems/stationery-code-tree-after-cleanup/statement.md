An office store keeps its item codes in a tree: below every code, smaller ones are on the left and larger ones on the right, all different. In a clean-up, only the codes from `lo` to `hi` (both included) are kept.

The kept codes form a new tree. A kept code stays below another kept code if it was below it before: removed codes simply drop out of the chain, and everything stays on the same side. It can be shown that the kept codes then have **one** top.

**Find how many codes are kept, the code at the top of the new tree, and how many levels it has.** One code alone is 1 level.

Write the function `cleanUp(n, val, left, right, lo, hi)` (in Python and C: `clean_up`) that returns the three numbers.
