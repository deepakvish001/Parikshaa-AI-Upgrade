A toy maker in Channapatna builds a puzzle box with `n` levers. Each lever is down or up. A **pattern** is written as one number: lever `i` adds `2^(i-1)` if it is up and `0` if it is down. So the patterns are `0` to `2^n - 1`.

One pattern, `f`, jams the box and must never appear. To test the box, he starts at pattern `a` and flips **one lever at a time**. Every pattern except `f` must appear **exactly once**, and the last one must be `b`.

**Print the patterns of such a test in order, or `-1` if there is none.**

Write the function `leverWalk(n, a, b, f)` (in Python and C: `lever_walk`) that returns the patterns.
