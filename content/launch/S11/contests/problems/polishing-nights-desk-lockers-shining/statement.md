A goldsmith school has `n` lockers in a row, numbered `1` to `n`. All of them are dull at first. On night `i`, for `i = 1` to `m`, an apprentice polishes every locker from `l_i` to `r_i`. A polished locker **shines** and stays shining, even if it is polished again.

There are `q` inspectors. Inspector `j` looks after the lockers from `a_j` to `b_j` and will sign as soon as **at least `k_j` of those lockers are shining**. The inspectors do not affect one another.

**For every inspector, find the first night after whose polishing he can sign, or `-1` if that never happens.**

Write the function `firstNights(n, nights, asks)` (in Python and C: `first_nights`) that returns one number for each inspector.
