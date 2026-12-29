`n` fields are joined by `n - 1` pipes into one tree: field `i` (from `2` to `n`) has a pipe to an earlier field `p[i]`. Opening that pipe gains `w[i]` litres an hour.

Field `v` can keep at most `c[v]` of the pipes that touch it open. **Exactly `k` pipes** must be open.

**Find the largest total gain**, or `-1` if `k` pipes cannot be open at the same time.

Write the function `bestFlow(n, k, c, p, w)` (in Python and C: `best_flow`) that returns it.
