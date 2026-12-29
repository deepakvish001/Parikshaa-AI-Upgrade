Find how many entries of a preorder list it takes to contradict an inorder list of the same binary tree.

`n` wells, numbered `1` to `n`, form a binary tree: one **head well**, and from every well at most one branch to the **left** and one to the **right**.

- Asha wrote a well first, then all wells of its left branch, then all of its right branch.
- Bilal wrote all wells of the left branch, then the well, then all of the right branch.
- Some entries may not agree.

**Find the smallest `k` such that no tree at all can have Bilal's list and also an Asha list beginning with her first `k` entries.** If some tree fits both full lists, the answer is `0`.

Write the function `firstClash(first, second)` (in Python and C: `first_clash`).
