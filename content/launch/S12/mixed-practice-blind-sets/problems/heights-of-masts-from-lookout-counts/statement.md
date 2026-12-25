`n` fishing boats are moored in one row, numbered `1` to `n` from left to right. Each boat has a mast, and a lookout sits on top of it, looking only to the **right**.

The lookout of boat `i` can see the mast of boat `j` (with `j > i`) if **every mast strictly between them is lower than mast `j`**. So the next mast is always seen. The height of the lookout's own mast does not matter.

Lookout `i` reports `v[i]`, the number of masts he sees. The height records are lost, and you must rebuild them.

**Give each mast a height, a positive integer, so that every report is correct and the tallest mast is as low as possible.** If no heights match the reports, say so.

Write the function `mastHeights(n, v)` (in Python and C: `mast_heights`). It returns the `n` heights, or an empty list if it is impossible.
