Count the ways to cut a trail of `n` points into **good stages**.

- Point `i` is at height `h[i]`.
- Each **stage** is a block of one or more points in a row, and every point is in exactly one stage.
- A stage is **good** if no point in it is lower than its first point, and none is higher than its last point. Heights may be equal. A stage of one point is always good.

**Count the ways to cut the trail so that every stage is good**, modulo `1000000007`.

Write the function `countPlans(n, h)` (in Python and C: `count_plans`).
