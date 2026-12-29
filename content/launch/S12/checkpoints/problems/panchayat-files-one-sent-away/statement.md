**Choose the order of work on `n` files, and which file to send away if any, so that the total cost is as small as possible.**

- The secretary starts at minute `0` and works on one file at a time, without a break.
- File `i` needs `t[i]` minutes. Until it is finished, `c[i]` rupees are paid for every minute. So a file finished at minute `F` costs `c[i] × F` rupees.
- Before starting, the secretary may send **at most one** file to the block office. That file then costs exactly `h[i]` rupees in all, and takes no time.

Write the function `leastLoss(n, t, c, h)` (in Python and C: `least_loss`) that returns this total.
