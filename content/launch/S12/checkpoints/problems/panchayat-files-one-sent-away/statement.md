The panchayat secretary has `n` files on her desk and starts at minute `0`. She works on one file at a time, without a break. File `i` needs `t[i]` minutes. Until it is finished, the panchayat pays `c[i]` rupees for every minute. So a file finished at minute `F` costs `c[i] × F` rupees.

She may also send **at most one** file to the block office, before she starts. That file then costs exactly `h[i]` rupees in all, and takes none of her time.

**Choose the order of work, and which file to send if any, so that the total cost is as small as possible.**

Write the function `leastLoss(n, t, c, h)` (in Python and C: `least_loss`) that returns this total.
