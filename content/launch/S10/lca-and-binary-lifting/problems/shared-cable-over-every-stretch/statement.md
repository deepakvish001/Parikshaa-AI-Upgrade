An electricity board has `n` poles. Pole `1` is at the substation. Every other pole `i` gets power from pole `parent[i]` through one line that is `length[i]` metres long.

A meter reader has a route of `m` poles `route[1], route[2], ..., route[m]`. A pole may appear more than once.

A **stretch** is any block of neighbouring entries of the route, from position `l` to position `r` (`l ≤ r`). The **common cable** of a stretch is the longest piece of cable, starting at the substation, that lies on the supply path of every pole in the stretch. The supply path of a pole is the way from pole `1` down to it.

**Find the sum of the common cable lengths, in metres, over all stretches.**

Write the function `commonCableSum(n, parent, length, route)` (in Python and C: `common_cable_sum`) that returns this sum.
