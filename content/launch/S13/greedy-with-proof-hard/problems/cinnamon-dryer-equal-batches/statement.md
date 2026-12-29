**Choose starting minutes for `n` batches on one dryer so that the largest delay is as small as possible, and return that delay.**

- Every batch needs **exactly `p` minutes**. The dryer holds one batch at a time, and a started batch cannot be taken out before it is done.
- Batch `i` cannot start before minute `r_i`, and is wanted dry at minute `d_i`.
- If it is done at minute `e`, its delay is `e - d_i`, or `0` if `e` is not later than `d_i`.

All numbers are known at the start. Batches can be dried in any order, and the dryer may stand empty and wait, even when batches are ready.

Write `leastDelay(p, r, d)` (in Python and C: `least_delay`) that returns it.
