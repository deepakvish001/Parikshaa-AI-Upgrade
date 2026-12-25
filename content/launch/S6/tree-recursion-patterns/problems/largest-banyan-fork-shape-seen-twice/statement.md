A forest student draws an old banyan's branches as a tree. The trunk fork is at the top, and every fork leads to at most two more forks, one on the left and one on the right. Each fork has a tag number.

A **branch** is one fork together with everything below it. Two branches are **alike** if one can be turned into the other by swapping the left and right sides at any forks you like. Only the shape counts; tag numbers do not matter.

**Find the size of the largest branch that is alike to another branch starting at a different fork.** The size is the number of forks in it. If no two branches are alike, the answer is `0`.

Write the function `largestTwinBranch(root)` (in Python and C: `largest_twin_branch`) that returns this size. `root` is the trunk fork; the tree is already built for you from the input.
