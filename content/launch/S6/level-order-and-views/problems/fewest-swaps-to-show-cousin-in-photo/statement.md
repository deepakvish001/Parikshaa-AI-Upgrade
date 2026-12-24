A family stands in the shape of its family tree. Every person has at most two children, one on the left and one on the right. All people of one generation stand in one row, with the left branches to the left.

A camera at the **right** side sees only the rightmost person of every row. Cousin `x` wants to be seen.

The photographer may do a **swap** at any person: that person's two children change places, and each takes their whole branch along. A missing child changes place too, so an only child moves from left to right or from right to left.

**Find the smallest number of swaps after which `x` is the rightmost person of the row.** It is always possible.

Write the function `minSwaps(root, x)` (in Python and C: `min_swaps`) that returns a list with this one number. All person numbers are different.
