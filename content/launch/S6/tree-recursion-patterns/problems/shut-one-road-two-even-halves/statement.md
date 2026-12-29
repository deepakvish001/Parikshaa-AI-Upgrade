Close one road of a binary tree of villages so that the two groups differ in total people as little as possible.

- From each village at most one left and one right road go further down.
- The value of a village is the number of people living there.
- Exactly **one** road must be closed. This cuts the villages into two groups.

**Print the smallest possible difference between the two totals.**

Write the function `smallestGap(root)` (in Python and C: `smallest_gap`) that returns this difference. `root` is the top village; the tree is already built for you from the input.
