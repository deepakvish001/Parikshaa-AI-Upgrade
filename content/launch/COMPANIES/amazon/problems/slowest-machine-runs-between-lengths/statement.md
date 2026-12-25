A packing line in a Nagpur warehouse has `n` machines in a row. Machine `i` can handle `a[i]` boxes an hour. A **shift plan** uses a stretch of neighbouring machines, and it works at the speed of the slowest machine in the stretch.

A plan is allowed only if the stretch has **at least `lo` and at most `hi` machines**.

**Add up the speeds of all allowed plans.** Two stretches with different start or end are different plans, even if the speeds in them are the same.

Write the function `totalSpeed(a, lo, hi)` (in Python and C: `total_speed`) that returns this sum.
