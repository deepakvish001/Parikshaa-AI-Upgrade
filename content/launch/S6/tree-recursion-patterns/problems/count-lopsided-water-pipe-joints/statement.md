Water enters a housing colony at one main joint. From every joint, at most two pipes go further: a left pipe and a right pipe, each ending in the next joint. Every joint has a tag number.

The **reach** of a side of a joint is the number of joints on the longest way down through that side. A side with no pipe has reach `0`. A joint is **lopsided** if the reaches of its left side and right side differ by more than `1`.

**Count the lopsided joints.**

Write the function `lopsidedJoints(root)` (in Python and C: `lopsided_joints`) that returns this count. `root` is the main joint; the tree is already built for you from the input.
