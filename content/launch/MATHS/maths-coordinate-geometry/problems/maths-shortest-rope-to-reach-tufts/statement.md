A goat is tied to a post at `(px, py)` on a farm. With a rope of length `r` it can reach every point inside or **on** the circle of radius `r` around the post.

A point `(x, y)` is inside or on that circle exactly when `(x-px)² + (y-py)² ≤ r²`.

There are `n` tufts of grass. The rope can only be a **whole number** of metres.

**Find the smallest whole length `r` with which the goat reaches at least `k` tufts, and how many tufts it then reaches.**

Write the function `shortestRope(px, py, x, y, k)` (in Python and C: `shortest_rope`).
