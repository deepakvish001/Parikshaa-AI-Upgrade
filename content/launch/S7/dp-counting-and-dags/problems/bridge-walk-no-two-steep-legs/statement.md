An engineer has a map of `n` platforms on a half built bridge and `m` one-way legs between them. Leg `i` goes from platform `a[i]` to platform `b[i]`, is `len[i]` metres long, and `steep[i]` is `1` for a steep leg (a ladder) and `0` for a flat one. No walk on these legs ever returns to a platform it has left.

Workers carry heavy tools, so a route must **never use two steep legs one right after the other**.

**Among the allowed routes from platform `1` to platform `n`, find the shortest length and how many routes have it, modulo `1000000007`.** Two routes are different if their lists of legs are different.

Write the function `shortestWalk(n, a, b, len, steep)` (in Python and C: `shortest_walk`) that returns the length and the count. If there is no allowed route, the length is `-1` and the count is `0`.
