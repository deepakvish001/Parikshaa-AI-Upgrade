A mountain trail has `n` marked points in order, and point `i` is at height `h[i]`. A guide cuts the trail into **stages**. Each stage is a block of one or more points in a row, and every point belongs to exactly one stage.

A stage is **good** if no point in it is lower than its first point, and no point in it is higher than its last point. Heights may be equal. A stage of one point is always good.

**Count the ways to cut the trail so that every stage is good.** Print the count modulo `1000000007`.

Write the function `countPlans(n, h)` (in Python and C: `count_plans`).
