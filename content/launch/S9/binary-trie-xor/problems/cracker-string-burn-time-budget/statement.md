For Diwali, `n` crackers are tied in one row. Cracker `i` has a colour code `c_i` and burns for `t_i` seconds.

A **show** is a block of one or more crackers that stand next to each other. They burn one after another, so the show lasts for the sum of their times. The colour of a show is the XOR of its colour codes.

The society allows a show of at most `T` seconds. **Find the largest colour a show can have.** If no show is allowed, the answer is `-1`.

Write the function `bestShow(n, T, c, t)` (in Python and C: `best_show`) that returns this value.
