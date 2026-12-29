Remove `n` of `3n` numbers so that the first half of what is left minus the second half is as small as possible. The numbers are the runs scored in `3n` overs, in the order they were bowled.

Strike out **exactly `n` overs**, any ones you like. The `2n` overs that remain keep their order. The first `n` of them form the **early spell**, and the last `n` form the **late spell**.

**Find the smallest possible value of (runs in the early spell) minus (runs in the late spell).** The value may be negative.

Write the function `minDifference(n, runs)` (in Python and C: `min_difference`) that returns it.
