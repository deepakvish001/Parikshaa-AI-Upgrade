A hill region has `n` villages. Village `1` is at the top. Every other village `v` has one path up to its upper village `parent[v]`, so the villages form a tree. A village `u` is **below** `v` if going up from `u` passes through `v`; `v` itself also counts.

Every village has a flag whose top is at height `h[v]`. A visitor stands at village `v` and looks down. **The flag of a village `u` below `v` is seen if it is strictly higher than every flag on the way from `v` to `u`** (with the flag of `v`, without the flag of `u` itself). So the visitor's own flag is always seen.

**For every village `v`, find how many flags a visitor at `v` sees.**

Write the function `seenFlags(n, parent, h)` (in Python and C: `seen_flags`) that returns the `n` counts.
