A family keeps its family tree on a wall. At the top is the oldest member. Every person has at most two children, drawn below them as a left child and a right child. The oldest member is generation 1, their children are generation 2, the grandchildren generation 3, and so on.

A **family line** goes from the oldest member down, child after child, and stops at a person who has **no** children. Its length is the generation number of that last person.

**Find the length of the longest family line minus the length of the shortest family line.**

Write the function `lineGap(root)` (in Python and C: `line_gap`) that returns this difference. `root` is the top node; the tree is already built for you from the input.
