Choose at most `k` heats for the largest points, when each chosen heat forces you to skip some after it.

There are `n` heats, one after another. Swimming heat `i` earns `p_i` points, but you must then **skip the next `r_i` heats**. You may swim **at most `k` heats** in the whole meet.

**Return the largest total of points you can earn.**

Write the function `bestPoints(p, r, k)` (in Python and C: `best_points`) that returns this total.
