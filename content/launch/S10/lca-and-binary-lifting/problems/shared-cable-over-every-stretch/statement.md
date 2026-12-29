Add up, over every block of the route, the length of the supply path shared by all its poles.

There are `n` poles. Pole `1` is at the substation. Every other pole `i` gets power from pole `parent[i]` through a line `length[i]` metres long.

A route lists `m` poles `route[1], route[2], ..., route[m]`. A pole may appear more than once. A **stretch** is any block of neighbouring entries from position `l` to `r` (`l ≤ r`).

The supply path of a pole is the way from pole `1` down to it. The **common cable** of a stretch is the longest piece of cable, starting at pole `1`, that lies on the supply path of every pole in the stretch.

**Return the sum of the common cable lengths, in metres, over all stretches.**

Write the function `commonCableSum(n, parent, length, route)` (in Python and C: `common_cable_sum`).
