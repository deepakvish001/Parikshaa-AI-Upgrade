A railway station notes the delay, in seconds, of every train that arrives. There are `n` trains, in the order they arrived.

The station master scores every stretch of `m` trains in a row. To be fair to the staff, only the `x` **smallest** delays of the stretch are counted, and the score is their sum.

**For every stretch of `m` consecutive trains, from the first stretch to the last, find the score.** Equal delays are separate trains: each of them may be counted.

Write the function `smallestSums(delays, m, x)` (in Python and C: `smallest_sums`) that gives the `n − m + 1` scores.
