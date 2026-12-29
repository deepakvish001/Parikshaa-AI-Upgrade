For every window of `m` numbers in a row, add up its `x` smallest. A station notes the delay, in seconds, of `n` trains in the order they arrived.

Only the `x` **smallest** delays of each stretch are counted, and the score is their sum.

**For every stretch of `m` consecutive trains, from the first stretch to the last, find the score.** Equal delays are separate trains: each of them may be counted.

Write the function `smallestSums(delays, m, x)` (in Python and C: `smallest_sums`) that gives the `n − m + 1` scores.
