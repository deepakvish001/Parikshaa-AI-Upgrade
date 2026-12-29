Count the lopsided joints in a binary tree of water pipes.

- From every joint at most a left and a right pipe go further, each ending in the next joint.
- The **reach** of a side is the number of joints on the longest way down through that side. A side with no pipe has reach `0`.
- A joint is **lopsided** if the reaches of its two sides differ by more than `1`.

**Return the number of lopsided joints.**

Write the function `lopsidedJoints(root)` (in Python and C: `lopsided_joints`) that returns this count. `root` is the main joint; the tree is already built for you from the input.
