For each substring of the text `t`, find the longest opening of the pattern `p` that it ends with.

An **opening** of `p` is its first `L` letters, for some `L` from 1 to the length of `p`. A query `l r` means the letters of `t` from position `l` to position `r`.

**For each query, give the length of the longest opening of `p` with which this piece ends.** The opening must lie fully inside the piece. If there is none, the answer is `0`. Queries do not change the text.

Write the function `clippingOpenings(p, t, queries)` (in Python and C: `clipping_openings`) that returns one length for each query, in order.
