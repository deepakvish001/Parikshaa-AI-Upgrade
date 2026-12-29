A ranger visits a binary tree of `n` platforms by tying and untying ropes. For every platform, find how many ropes are tied when she first stands on it.

From a platform at most one ladder goes down to a **left** and one to a **right** platform. Platform `1` is the highest, and she starts there. Standing on `P`:

- If `P` has no left ladder, she moves along its right way (a ladder or a rope).
- Otherwise she finds `Q`: one step down the left ladder of `P`, then down right ladders as far as possible (never using the rope back to `P`).
  - If `Q` has no rope to `P`, she **ties** one from `Q` to `P` and moves down to the left of `P`.
  - If `Q` already has it, she **unties** it and moves along the right way of `P`.

A rope serves as the right way of `Q`. She stops when there is no right way to move along.

**Return, for every platform, the number of ropes tied when she first stands on it** (before tying any new one there).

Write the function `ropesSeen(n, left, right)` (in Python and C: `ropes_seen`).
