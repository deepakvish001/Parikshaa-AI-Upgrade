From the inorder and postorder logs of a binary tree of joints, find the first and last joint of every joint's part.

- From each joint at most one pipe goes to a **left** joint and one to a **right** joint. Joints are numbered `1` to `n`.
- The **part** of a joint is the joint itself and every joint fed through it.
- The **walking log** lists all joints on the left side, then the joint, then all on the right side.
- The **repair log** lists all joints on the left side, then all on the right side, then the joint.

**For every joint, give the first and the last joint of its part in the walking log.**

Write the function `jointEnds(walking, repair)` (in Python and C: `joint_ends`) that returns these two numbers for joints `1..n`.
