Find the shortest allowed route from platform `1` to platform `n`, and how many routes have that length.

- There are `n` platforms and `m` one-way legs. Leg `i` goes from `a[i]` to `b[i]`, is `len[i]` metres long, and `steep[i]` is `1` if steep, `0` if flat.
- No walk ever returns to a platform it has left.
- A route must **never use two steep legs one right after the other**.
- Two routes are different if their lists of legs differ.

**Return the shortest length and the number of such routes, modulo `1000000007`.** If there is no allowed route, the length is `-1` and the count is `0`.

Write the function `shortestWalk(n, a, b, len, steep)` (in Python and C: `shortest_walk`).
