Only the codes from `lo` to `hi` (both included) are kept in a search tree. **Find how many codes are kept, the code at the top of the new tree, and how many levels it has.** One code alone is 1 level.

- The tree has all different codes, smaller ones on the left and larger ones on the right.
- The kept codes form a new tree. A kept code stays below another kept code if it was below it before: removed codes drop out of the chain, and everything stays on the same side.
- The kept codes then have **one** top.

Write `cleanUp(n, val, left, right, lo, hi)` (in Python and C: `clean_up`) that returns the three numbers.
