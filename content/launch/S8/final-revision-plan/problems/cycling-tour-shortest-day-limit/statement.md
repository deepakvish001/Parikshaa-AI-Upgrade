Find the smallest daily distance limit that lets all stretches be ridden, in order, in at most `d` days.

There are `n` road stretches, and stretch `i` is `a_i` km long. They must be ridden in the given order, and a stretch cannot be cut into two days.

On the **first** day the riders start fresh. On **every later day** they first ride a warm-up loop of `w` km, and it counts in that day's distance. No day's distance may be more than the daily limit.

**Return the smallest daily limit with which the tour can be finished in at most `d` days.**

Write the function `smallestLimit(a, d, w)` (in Python and C: `smallest_limit`) that returns it.
