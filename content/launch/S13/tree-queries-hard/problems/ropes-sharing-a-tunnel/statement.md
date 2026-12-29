For every query, count the ropes that share at least one tunnel with a lift's route.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from, so there is exactly one route between any two caves.

You get `q` lines. Line `i` is one of these:

- `1 u v`: a rope is laid through all tunnels on the route from `u` to `v`. If `u = v`, it stays inside this cave and lies in no tunnel.
- `2 i`: the rope laid in line `i` is taken away. Lines are counted from 1. It is always an earlier line of kind `1` whose rope is still there.
- `3 u v`: a small lift wants to drive from `u` to `v`. A rope is in its way if the rope and the lift's route **share at least one tunnel**. Meeting only inside a cave is no problem.

**For every line of kind `3`, return how many ropes are in the way at this moment.** Each rope counts once, however many tunnels it shares. The lift changes nothing.

Write `ropesMet(n, p, ops)` (in Python and C: `ropes_met`) that returns the answers in order.
