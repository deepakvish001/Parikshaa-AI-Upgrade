A group of at least `2` students **splits** into a group of `floor(n / 2)` and a group of `floor(n / 3)` (`floor` rounds down), so `7` splits into `3` and `2`. A group of `0` or `1` cannot split: it is a **leaf**.

Join each group to its two parts and you get a tree. **For each starting size `n`, print the number of leaves.** If `n` is `1`, the start is the only leaf.

Write it as a recursive function `countLeaves(n)` (in Python and C: `count_leaves`). Trust the smaller calls: if `countLeaves` works for the two parts, how do you get the whole?
