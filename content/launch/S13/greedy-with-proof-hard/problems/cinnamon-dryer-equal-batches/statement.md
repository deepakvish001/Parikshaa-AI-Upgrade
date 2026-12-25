A cinnamon farm near Wayanad has one dryer. Every batch needs **exactly `p` minutes** in it. The dryer holds one batch at a time, and a batch that has started cannot be taken out before it is done.

There are `n` batches. Batch `i` comes from the field at minute `r_i`, so it cannot start earlier. The buyer wants it dry at minute `d_i`. If it is done at minute `e`, its delay is `e - d_i`, or `0` if `e` is not later than `d_i`.

All numbers are known in the morning. The batches can be dried in any order, and the dryer may stand empty and wait, even when batches are ready.

**Choose the starting minutes so that the largest delay of all batches is as small as possible, and find this delay.**

Write the function `leastDelay(p, r, d)` (in Python and C: `least_delay`) that returns it.
