Find the smallest daily walking limit `T` with which the route can be finished in at most `d` days.

- The route has `n` stretches. Stretch `i` takes `a[i]` minutes on foot.
- The stretches must be covered **in order**. Every day covers some of the next stretches, each one fully on that day.
- **On each day, one stretch of that day may be ridden on an elephant**, and then it needs no walking. You choose which one. The other stretches are walked.

**Find the smallest `T` such that the whole route can be finished in at most `d` days with at most `T` minutes of walking on every day.**

Write the function `minLimit(n, d, a)` (in Python and C: `min_limit`) that returns `T`.
