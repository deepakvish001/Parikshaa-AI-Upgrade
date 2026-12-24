A forest camp has `n` platforms in the trees, joined by ladders. From a platform, at most one ladder goes down to a **left** platform and one to a **right** platform. Platform `1` is the highest.

A ranger must visit all platforms but has a bad memory and no notebook. So she follows these rules, starting at platform `1`. She is standing on platform `P`.

- If `P` has no left ladder, she moves along its right way (a ladder or a rope).
- Otherwise she looks for platform `Q`: one step down the left ladder of `P`, then down right ladders as far as possible (never using the rope that leads back to `P`).
  - If `Q` has no rope to `P`, she **ties a rope** from `Q` to `P` and moves down to the left of `P`.
  - If `Q` already has that rope, she **unties** it and moves along the right way of `P`.

A rope serves as the right way of `Q`. She stops when there is no right way to move along.

**For every platform, find how many ropes are tied at the moment she first stands on it** (before she ties any new one there).

Write the function `ropesSeen(n, left, right)` (in Python and C: `ropes_seen`).
