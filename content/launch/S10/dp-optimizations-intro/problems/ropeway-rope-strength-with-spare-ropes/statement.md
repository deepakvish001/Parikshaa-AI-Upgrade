A village ropeway will use a new kind of rope. Loads come in levels `1` to `n`. There is an unknown **safe level** `S` from `0` to `n`: the rope holds every load of level `S` or less, and snaps under any higher load.

You have `k` sample ropes. In one test you choose a level and hang that load on a rope.

- If the rope **holds**, the test takes `a` hours, and the same rope can be used again.
- If the rope **snaps**, the test takes `b` hours, and that rope is gone.

You plan each test after seeing the results so far. You must finish knowing `S` for sure, using at most `k` ropes.

**Find the smallest number of hours that is always enough, whatever `S` is.**

Write the function `quickestTest(n, k, a, b)` (in Python and C: `quickest_test`).
