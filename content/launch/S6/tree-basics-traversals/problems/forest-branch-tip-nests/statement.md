Count the tips of a binary tree: the forks from which **no** branch grows.

- From every fork at most two branches grow, one left and one right, and each ends at another fork.
- There is exactly one nest at every tip.
- Every fork has a tag number. The tags do not change the count.

**Return the number of tips.**

Write the function `countTips(root)` (in Python and C: `count_tips`) that returns it. `root` is the top node; the tree is already built for you from the input.
