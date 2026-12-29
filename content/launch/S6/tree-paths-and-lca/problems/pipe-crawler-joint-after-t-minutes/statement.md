A robot moves from joint `a` to joint `b` in a binary tree. Find where it is after `t` minutes.

- From each joint at most one pipe goes down to a left joint and one to a right joint. Every joint has its own number.
- The robot can go up or down. It takes the only way that passes no joint twice.
- Crossing one pipe takes `1` minute.

**Return the joint where the robot is after `t` minutes.** If it reaches `b` before that, it stays at `b`.

Write the function `jointAfter(root, a, b, t)` (in Python and C: `joint_after`) that returns the joint number.
