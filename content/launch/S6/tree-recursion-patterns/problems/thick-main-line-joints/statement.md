Give every joint of a binary tree a grade, and count the joints whose grade equals the top joint's grade.

- A joint with no pipe below it has grade `1`.
- A joint with one pipe below it has the same grade as the joint under it.
- A joint with two pipes: if both joints under it have the same grade `g`, it gets `g + 1`. If not, it gets the larger of the two.

The **main line** is every joint whose grade equals the grade of the pump joint (the top).

**Return the number of joints on the main line.**

Write the function `mainLineJoints(root)` (in Python and C: `main_line_joints`) that returns this count. `root` is the pump joint; the tree is already built for you from the input.
