A goat is tied to a post at `(px, py)` with a rope of length `r`. It can reach every point inside or **on** the circle of radius `r` around the post. **Find the smallest whole length `r` with which it reaches at least `k` tufts of grass, and how many tufts it then reaches.**

- There are `n` tufts.
- The length `r` must be a **whole number**.
- Point `(x, y)` is inside or on the circle exactly when `(x-px)² + (y-py)² ≤ r²`.

Write the function `shortestRope(px, py, x, y, k)` (in Python and C: `shortest_rope`).
