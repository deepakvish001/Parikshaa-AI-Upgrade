In a binary family tree, find the length of the longest family line minus the length of the shortest one.

- Every person has at most two children, a left child and a right child.
- The top person is generation 1, their children generation 2, the grandchildren generation 3, and so on.
- A **family line** goes from the top person down, child after child, and stops at a person with **no** children.
- Its length is the generation number of that last person.

**Return the longest length minus the shortest length.**

Write the function `lineGap(root)` (in Python and C: `line_gap`) that returns this difference. `root` is the top node; the tree is already built for you from the input.
