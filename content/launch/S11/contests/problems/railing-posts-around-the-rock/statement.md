Meera the blacksmith is repairing a long railing. It already has `n` iron posts in a straight line, at distances `p[1] < p[2] < ... < p[n]` metres from the gate. She has iron for at most `k` new posts.

A new post can be fixed only at a **whole-metre** mark between `p[1]` and `p[n]`. There are `z` rocky stretches. A post **cannot** be fixed strictly inside a rocky stretch `(x, y)`, but it can be fixed exactly at `x` or at `y`. No old post stands strictly inside a stretch.

The **widest gap** of the railing is the largest distance between two neighbouring posts, old or new.

**Find the smallest widest gap that Meera can reach.** She need not use all the new posts.

Write the function `smallestGap(posts, rocks, k)` (in Python and C: `smallest_gap`) that returns it.
