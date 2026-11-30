A rumour is spreading in Saraswati Vidya Mandir before the school fest. It starts with a group of `n` students. Whenever a group has at least `2` students, it **splits** into two smaller groups:

- one group of `floor(n / 2)` students, and
- one group of `floor(n / 3)` students.

Here `floor` rounds down, so a group of `7` splits into `3` and `2`. Some students drop out at every split, and that is fine. A group of `0` or `1` students cannot split any more: it stops and is called a **leaf**.

If you draw every group and join each group to its two parts, you get a tree. **For each starting size `n`, print the number of leaves of this tree.** If `n` is `1`, the starting group is itself the only leaf, so the answer is `1`.

Write it as a recursive function `countLeaves(n)` (in Python and C: `count_leaves`). Trust the smaller calls: if `countLeaves` already works for the two parts, how do you get the answer for the whole group?
