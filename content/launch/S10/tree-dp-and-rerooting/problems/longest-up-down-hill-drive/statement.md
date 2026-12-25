There are `n` hill villages. Village `i` stands at height `h[i]`. For every `i ≥ 2` one road joins village `i` to an older village `par[i]`, which has a smaller number. So there is exactly one route between any two villages.

A route is **seesaw** if the drive goes up and down in turn: after a road that climbs, the next road descends, and after a road that descends, the next one climbs. A road between two villages of the same height cannot be part of a seesaw route. The route may start with a climb or with a descent. It never visits a village twice.

**Find the largest number of roads in a seesaw route, and how many seesaw routes have that many roads.** A route and the same route driven backwards are counted once. If no road can be used at all, the largest number is `0`, and every single village counts as one route.

Write the function `seesawDrive(n, h, par)` (in Python and C: `seesaw_drive`) that returns the two numbers.
