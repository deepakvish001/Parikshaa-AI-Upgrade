There are `t` pairs of numbers. In one **round**, the larger number is replaced by the remainder left when it is divided by the smaller one. A pair is finished as soon as one of its numbers is `0`. **Find the pair that needs the most rounds, and that number of rounds.**

- If the two numbers are equal, one round turns one of them into `0`.
- Pairs are numbered from `1` in the given order.
- On a tie, take the earliest pair.

Write the function `slowestPair(pairs)` (in Python and C: `slowest_pair`) that returns the pair's number and its rounds.
