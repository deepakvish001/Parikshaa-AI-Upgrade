The water pipes of a town form a binary tree of joints: from each joint at most one pipe goes down to a left joint and one to a right joint. Every joint has its own number.

A small inspection robot crawls inside the pipes from joint `a` to joint `b`. It can go up or down, and it takes the only way that passes no joint twice. Crossing one pipe takes `1` minute.

**Find the joint where the robot is after `t` minutes.** If it reaches `b` before that, it stays at `b`.

Write the function `jointAfter(root, a, b, t)` (in Python and C: `joint_after`) that returns the joint number.
