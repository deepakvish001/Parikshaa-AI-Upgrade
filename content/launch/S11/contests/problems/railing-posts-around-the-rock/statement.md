A railing has `n` posts in a straight line, at distances `p[1] < p[2] < ... < p[n]` metres from the gate. You may add at most `k` new posts.

A new post can be fixed only at a **whole-metre** mark between `p[1]` and `p[n]`. There are `z` rocky stretches. A post **cannot** be fixed strictly inside a rocky stretch `(x, y)`, but it can be fixed exactly at `x` or at `y`. No old post stands strictly inside a stretch.

The **widest gap** is the largest distance between two neighbouring posts, old or new.

**Find the smallest widest gap that can be reached.** Not all new posts have to be used.

Write the function `smallestGap(posts, rocks, k)` (in Python and C: `smallest_gap`) that returns it.
