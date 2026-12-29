Print the joint numbers in the order in which a plumber seals them.

- At every joint the pipe splits into at most a left and a right smaller pipe, each to another joint.
- A joint may be sealed **only after all joints further down both of its pipes are sealed**.
- When there is a choice, he finishes the whole left side before he starts the right side.

**Return the joint numbers in sealing order.**

Write the function `sealOrder(root)` (in Python and C: `seal_order`) that returns them as a list. `root` is the top node; the tree is already built for you from the input.
