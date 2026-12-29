For each request, find the fewest sends that carry a reading from pole `u` up to pole `v`.

The `n` poles form a tree with pole `1` at the office, and every other pole `i` has one line to pole `parent[i]`. The radio on pole `i` can send to any pole that is **at most `range[i]` lines above it** on the way to pole `1`. It cannot send downwards or sideways.

`v` is `u` itself or lies on the way from `u` to pole `1`. Any pole may receive the message and send it on.

**Return the smallest number of sends**, or `-1` if it is impossible.

Write the function `fewestHops(n, parent, range, requests)` (in Python and C: `fewest_hops`) that returns one number for every request.
