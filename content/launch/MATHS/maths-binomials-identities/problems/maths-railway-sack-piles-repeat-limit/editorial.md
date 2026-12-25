## Problem

**Count the partitions of n that use no part size more than r times, for many questions.**

```text
Input   Output
2       3
5 1     7
6 2
```

In the first question the allowed arrangements of 5 sacks are 5, 4+1 and 3+2. In the second there are 7 ways for 6 sacks.

## Understand The Problem

- A pile arrangement is a partition: order does not matter.
- The limit is on how often one size repeats, not on the number of piles.
- With `r ≥ n` the limit does nothing.

> **Note:** A knapsack per question is correct but costs n² for each one.

## Coming Up With The Solution

### Example 1: seven sacks, each size once

Take n = 7 and r = 1. The partition numbers are 1, 1, 2, 3, 5, 7, 11, 15. The cuts are 2 and 4 (for k = 1) with sign minus, and 10 is already too big. So the answer is 15 - part[5] - part[3] = 15 - 7 - 3 = 5: 7, 6+1, 5+2, 4+3, 4+2+1.

**Why this example?** It uses both powers of k = 1, the two places where a common slip happens.

### Brute force

For each question run a knapsack that takes every size 0 to r times. At n = 20000 and many questions this is far too slow.

### Optimal

For one size s the factor is 1 + x^s + ... + x^(rs) = (1 - x^(s(r+1)))/(1 - x^s). The bottoms multiply to P(x), the partition numbers. The tops multiply to the pentagonal series with x replaced by x^(r+1). So the answer is P[n] + Σ (-1)^k (P[n - (r+1)k(3k-1)/2] + P[n - (r+1)k(3k+1)/2]). P is built once with r+1 = 1 in the same series.

## Writing The Solution

Read the input, call `sackPiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-railway-sack-piles-repea-run]]

The time complexity is O(N·√N + t·√N), N is the largest n and the extra space is O(N).

Common mistake: using r in place of r+1, or dropping the second power of each k.

**A limit on repeats is one sparse series on top of the plain partitions.**
