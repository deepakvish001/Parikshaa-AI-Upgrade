**Find the number of joints in the largest tidy branch, and the node at its top.** If several tidy branches are that large, take the smallest top node number.

- Every joint of a forked water line has a number, all different, and may have one pipe left and one right.
- A **branch** is a joint together with everything below it.
- A branch is **tidy** when both hold:
  - for every joint in it, all numbers on its left side are smaller and all numbers on its right side are larger;
  - its numbers, put in order, have **no gap**: for example 6, 7, 8, 9.

Write `tidyBranch(n, val, left, right)` (in Python and C: `tidy_branch`) that returns the size and the top node.
