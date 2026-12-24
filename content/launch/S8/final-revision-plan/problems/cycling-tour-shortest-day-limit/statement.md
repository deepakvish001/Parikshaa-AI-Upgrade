A cycling club plans a tour of `n` road stretches. They must be ridden in the given order, and a stretch cannot be cut into two days. Stretch `i` is `a_i` km long. The tour may take at most `d` days.

On the **first** day the riders start fresh. On **every later day** they first ride a warm-up loop of `w` km, and it counts in that day's distance.

The club picks a **daily limit**: no day's distance may be more than it.

**Find the smallest daily limit with which the tour can be finished in at most `d` days.**

Write the function `smallestLimit(a, d, w)` (in Python and C: `smallest_limit`) that returns it.
