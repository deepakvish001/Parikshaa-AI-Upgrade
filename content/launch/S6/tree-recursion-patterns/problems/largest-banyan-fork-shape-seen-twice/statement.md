Find the size of the largest branch of a binary tree that is alike to another branch.

- Every fork leads to at most one left and one right fork.
- A **branch** is one fork together with everything below it.
- Two branches are **alike** if one can be turned into the other by swapping left and right at any forks you like. Only shape counts, not tag numbers.
- The other branch must start at a different fork. The size is the number of forks.

**Return the size of the largest such branch. If no two branches are alike, the answer is `0`.**

Write the function `largestTwinBranch(root)` (in Python and C: `largest_twin_branch`) that returns this size. `root` is the trunk fork; the tree is already built for you from the input.
