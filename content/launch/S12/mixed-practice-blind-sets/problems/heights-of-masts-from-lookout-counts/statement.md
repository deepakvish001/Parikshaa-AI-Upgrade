**Give each mast a height, a positive integer, so that every report is correct and the tallest mast is as low as possible.** If no heights match, say so.

- `n` boats stand in one row, numbered `1` to `n` from left to right. Each has a mast with a lookout on top, looking only to the **right**.
- The lookout of boat `i` can see the mast of boat `j` (with `j > i`) if **every mast strictly between them is lower than mast `j`**. So the next mast is always seen.
- The height of the lookout's own mast does not matter.
- Lookout `i` reports `v[i]`, the number of masts seen.

Write the function `mastHeights(n, v)` (in Python and C: `mast_heights`). It returns the `n` heights, or an empty list if it is impossible.
