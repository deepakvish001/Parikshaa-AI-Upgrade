A water department lays pipes as a tree. It starts at the pump joint, and from every joint at most one pipe goes to a left joint and at most one to a right joint. Every joint has a tag number.

Each joint gets a **grade** that decides how thick its pipe must be:

- A joint with no pipe below it has grade `1`.
- A joint with one pipe below it has the same grade as the joint under it.
- A joint with two pipes: if both joints under it have the same grade `g`, it gets `g + 1`. If not, it gets the larger of the two.

The **main line** is every joint whose grade equals the grade of the pump joint.

**Count the joints on the main line.**

Write the function `mainLineJoints(root)` (in Python and C: `main_line_joints`) that returns this count. `root` is the pump joint; the tree is already built for you from the input.
