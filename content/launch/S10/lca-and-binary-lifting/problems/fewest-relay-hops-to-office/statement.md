An electricity board collects meter readings by radio. The `n` poles form a tree with pole `1` at the main office, and every other pole `i` has one line to pole `parent[i]`. The radio on pole `i` can send a message to any pole that is **at most `range[i]` lines above it** on the way to pole `1`. It cannot send downwards or sideways.

A reading starts at pole `u` and must reach pole `v`, which is `u` itself or lies on the way from `u` to pole `1`. Any pole may receive the message and send it on. **Find the smallest number of sends that brings the reading to `v`**, or `-1` if it is impossible.

Write the function `fewestHops(n, parent, range, requests)` (in Python and C: `fewest_hops`) that returns one number for every request.
