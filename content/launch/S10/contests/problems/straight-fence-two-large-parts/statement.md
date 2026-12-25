An elephant reserve is a convex polygon. Its corners are `n` posts, given **counter-clockwise**, at points with whole-number coordinates. No three posts are on one line.

The rangers want to put one straight fence from a post to another post. It splits the reserve into two parts. So that both herds have enough room, **each of the two parts must have area at least `K / 2`**. In other words, twice the area of each part is at least `K`.

**Count the pairs of posts between which the fence can be put.** The fence from post `i` to post `j` and the one from `j` to `i` are the same fence.

Note that a fence along a side of the polygon leaves a part with area 0, so it is never allowed.

Write the function `countFences(n, k, x, y)` (in Python and C: `count_fences`) that returns this count.
