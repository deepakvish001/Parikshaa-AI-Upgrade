A colony's water pipes start at one main joint. From each joint at most one pipe goes to a **left** joint and one to a **right** joint. The joints are numbered `1` to `n`. The **part** of a joint is the joint itself and every joint fed through it.

The drawing is missing. Two logs are left.

- The **walking log** lists all joints on the left side, then the joint, then all joints on the right side.
- The **repair log** lists all joints on the left side, then all on the right side, and then the joint.

**For every joint, find the first and the last joint of its part in the walking log.**

Write the function `jointEnds(walking, repair)` (in Python and C: `joint_ends`) that returns, for joints `1..n`, these two numbers.
