**Find the smallest number of swaps after which person `x` is the rightmost person of their row.** It is always possible.

- A family stands as its family tree. Every person has at most two children, one left and one right.
- All people of one generation stand in one row, with left branches to the left.
- A **swap** at any person makes that person's two children change places, each with their whole branch. A missing child changes place too, so an only child moves from left to right or from right to left.

Write `minSwaps(root, x)` (in Python and C: `min_swaps`) that returns a list with this one number. All person numbers are different.
