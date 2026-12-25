A mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. So there is exactly one route between any two caves.

Ropes are laid in the mine and taken away again. You get `q` lines, one after another. Line `i` is one of these:

- `1 u v`: a rope is laid through all tunnels on the route from `u` to `v`. If `u = v`, the rope stays inside this cave and lies in no tunnel.
- `2 i`: the rope that was laid in line `i` is taken away. The lines are counted from 1. It is always a line of kind `1` before this one, and its rope is still there.
- `3 u v`: a small lift wants to drive from `u` to `v`. A rope is in its way if the rope and the route of the lift **share at least one tunnel**. It is no problem if they only meet inside a cave.

**For every line of kind `3`, find how many ropes are in the way at this moment.** Each rope counts once, however many tunnels it shares with the route. The lift changes nothing.

Write the function `ropesMet(n, p, ops)` (in Python and C: `ropes_met`) that returns the answers in order.
