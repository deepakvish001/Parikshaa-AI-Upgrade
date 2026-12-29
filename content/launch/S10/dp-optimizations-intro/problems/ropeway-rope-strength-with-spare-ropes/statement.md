Find the hours that are always enough to learn the safe level of a rope.

- Loads come in levels `1` to `n`. An unknown **safe level** `S` from `0` to `n`: the rope holds every load of level `S` or less, and snaps under any higher one.
- You have `k` sample ropes. A test hangs one level on a rope.
- If it **holds**, the test takes `a` hours and the rope can be used again.
- If it **snaps**, the test takes `b` hours and that rope is gone.

Each test is planned after seeing earlier results. You must end knowing `S` for sure, using at most `k` ropes.

**Find the smallest number of hours that is always enough, whatever `S` is.**

Write the function `quickestTest(n, k, a, b)` (in Python and C: `quickest_test`).
