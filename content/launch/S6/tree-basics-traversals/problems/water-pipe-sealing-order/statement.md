A village water line starts at a joint near the tank. At every joint the pipe splits into at most two smaller pipes, left and right, and each goes to another joint. A plumber has to seal every joint. A joint may be sealed **only after all joints further down both of its pipes are sealed**. When there is a choice, he finishes the whole left side before he starts the right side.

**Print the joint numbers in the order in which he seals them.**

Write the function `sealOrder(root)` (in Python and C: `seal_order`) that returns the joint numbers as a list. `root` is the top node; the tree is already built for you from the input.
