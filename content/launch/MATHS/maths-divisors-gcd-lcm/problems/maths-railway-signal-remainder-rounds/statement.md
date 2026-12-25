A railway signal box runs a self test on pairs of numbers. In one **round**, it takes the larger of the two numbers and replaces it by the remainder left when it is divided by the smaller one. The test of a pair ends as soon as one of the two numbers is `0`. If the two numbers are equal, one round turns one of them into `0`.

There are `t` pairs. **Find the pair whose test needs the most rounds, and that number of rounds.** Pairs are numbered from `1` in the given order. If several pairs need the same largest number of rounds, take the earliest one.

Write the function `slowestPair(pairs)` (in Python and C: `slowest_pair`) that returns the pair's number and its rounds.
