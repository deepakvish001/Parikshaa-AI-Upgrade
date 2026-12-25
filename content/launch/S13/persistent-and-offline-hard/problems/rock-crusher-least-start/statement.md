There are `n` rocks in a row at the bottom of a mine, and rock `i` has hardness `h[i]`. A crusher with strength `S` can crush a rock only if the hardness of the rock is at most `S`. After it crushes a rock of hardness `x`, its strength grows from `S` to `S + x`.

A test `(l, r)` uses only the rocks `l, l+1, ..., r`. The crusher must crush all of them, one after another, and the operator may choose **any order**. Every rock is crushed once.

**For each of the `q` tests, find the smallest starting strength with which all rocks of the test can be crushed.** The starting strength is a whole number. The tests do not affect each other: every test starts with all rocks in place.

Write the function `leastStart(h, tests)` (in Python and C: `least_start`) that returns the answers in order.
