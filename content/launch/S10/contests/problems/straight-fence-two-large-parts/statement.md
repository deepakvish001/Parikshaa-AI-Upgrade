Count the pairs of corners whose straight cut leaves both parts of a convex polygon large enough.

- The polygon's corners are `n` posts, given **counter-clockwise**, with whole-number coordinates. No three are on one line.
- A straight fence from one post to another splits the polygon into two parts.
- **Each part must have area at least `K / 2`**, that is, twice its area is at least `K`.
- A fence along a side leaves a part of area 0, so it is never allowed.

**Count the pairs of posts where the fence can go.** `i` to `j` and `j` to `i` are the same fence.

Write the function `countFences(n, k, x, y)` (in Python and C: `count_fences`) that returns this count.
