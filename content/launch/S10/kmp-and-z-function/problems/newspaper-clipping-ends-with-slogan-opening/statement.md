Meena keeps one long line of newspaper text `t`. A party has a slogan `p`. An **opening** of the slogan is its first `L` letters, for some `L` from 1 to the length of `p`.

Meena cuts clippings from the line. A clipping `l r` holds the letters of `t` from position `l` to position `r`. For each clipping, **find the length of the longest opening of the slogan with which the clipping ends**. The opening must lie fully inside the clipping. If there is none, the answer is `0`. Clippings do not change the line.

Write the function `clippingOpenings(p, t, queries)` (in Python and C: `clipping_openings`) that returns one length for each clipping, in order.
