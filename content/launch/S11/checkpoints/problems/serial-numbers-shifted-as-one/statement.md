A gang of `m` members has badge numbers `p_1, ..., p_m`. Some of them may be equal, because the gang copies badges. The members entered a warehouse one right after another, in **some unknown order**.

To hide this, someone changed the gate log: the **same** whole number `d` was added to the badge number of every gang member. `d` is unknown, and it may be negative or zero. Entries of other people were not changed. The log now shows `t_1, ..., t_n`.

So the gang may be the block `t_s, ..., t_{s+m-1}` if for one number `d` that block, in some order, is exactly `p_1 + d, ..., p_m + d`, each value as many times as in the roster.

**Count the starting positions `s` where the gang may be, and find the smallest such `s`.**

Write the function `hiddenRoster(m, n, p, t)` (in Python and C: `hidden_roster`) that returns the count and the smallest start.
