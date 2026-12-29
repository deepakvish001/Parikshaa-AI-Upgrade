**Print the patterns of a test in order, or `-1` if there is none.**

- A box has `n` levers, each down or up. A **pattern** is one number: lever `i` adds `2^(i-1)` if it is up and `0` if it is down. So the patterns are `0` to `2^n - 1`.
- The test starts at pattern `a` and flips **one lever at a time**.
- Pattern `f` jams the box and must never appear.
- Every pattern except `f` must appear **exactly once**, and the last one must be `b`.

Write the function `leverWalk(n, a, b, f)` (in Python and C: `lever_walk`) that returns the patterns.
