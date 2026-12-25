There are `n` police posts in a row on a highway, numbered `1` to `n`. Post `i` has `v_i` free cars. You must handle `q` requests, in order:

- `1 i x`: the number of free cars at post `i` becomes `x`.
- `2 s x`: a convoy starts at post `s` and visits posts `s, s+1, ..., r`. At the end, **one visited post keeps all its cars as the local reserve**: the post with the most cars among those visited. The cars of all other visited posts join the convoy.

**For each request of type 2, print the smallest `r` such that the convoy gets at least `x` cars**, or `-1` if no `r` up to `n` works.

Write the function `convoyEnds(v, ops)` (in Python and C: `convoy_ends`) that returns the answers to the type 2 requests.
