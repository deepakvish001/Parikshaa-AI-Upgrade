`n` lockers, numbered `1` to `n`, are all dull at first. On night `i`, for `i = 1` to `m`, every locker from `l_i` to `r_i` is polished. A polished locker **shines** and stays shining, even if polished again.

There are `q` inspectors. Inspector `j` watches lockers `a_j` to `b_j` and signs as soon as **at least `k_j` of those lockers are shining**. Inspectors do not affect one another.

**For every inspector, find the first night after whose polishing they can sign, or `-1` if that never happens.**

Write the function `firstNights(n, nights, asks)` (in Python and C: `first_nights`) that returns one number for each inspector.
