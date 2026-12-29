For every village, count the flags a visitor there sees looking down.

- `n` villages form a tree. Village `1` is at the top; every other village `v` has one path up to `parent[v]`.
- `u` is **below** `v` if going up from `u` passes through `v`; `v` itself also counts.
- Every flag top is at height `h[v]`.
- From village `v`, **the flag of a village `u` below `v` is seen if it is strictly higher than every flag on the way from `v` to `u`** (with the flag of `v`, without that of `u`). So the visitor's own flag is always seen.

**For every village `v`, find how many flags a visitor at `v` sees.**

Write the function `seenFlags(n, parent, h)` (in Python and C: `seen_flags`) that returns the `n` counts.
