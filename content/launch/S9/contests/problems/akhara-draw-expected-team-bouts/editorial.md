## Problem

**Find the expected number of bouts fought by the wrestlers of a range of ranks in a random knockout.**

```text
Input   Output
2 3     2
1 1     665496237
2 2     332748120
3 4
```

In a draw of 4, the champion fights twice. Rank 4 fights once. Rank 2 and 3 reach the final with chance 2/3 and 1/3.

## Understand The Problem

- The stronger wrestler always wins.
- A wrestler with `k` wins fights his next bout too, unless he is the champion.
- The expected value of a sum is the sum of the expected values.

> **Note:** There are n rounds, so a wrestler fights at most n bouts.

## Coming Up With The Solution

### Example 1: a draw of eight, rank 3

Rank 3 always fights once. He reaches round 2 if his first opponent is one of the 5 weaker wrestlers out of 7, chance 5/7. He reaches round 3 if the other 3 wrestlers of his block of 4 are all weaker, chance C(5,3) / C(7,3) = 10/35. The expected number is 1 + 5/7 + 2/7 = 2.

**Why this example?** It shows each round as one choice of the block.

### Brute force

Play every order of the wrestlers. That is N! orders, hopeless beyond eight wrestlers.

### Optimal

The wrestler of rank `x` fights bout `k+1` when he wins `k` bouts, that is, when the other `m = 2^k - 1` wrestlers of his block are all from the `N - x` weaker ones. The chance is `C(N - x, m) / C(N - 1, m)`. Sum over `x` from `l` to `r`: the hockey-stick identity gives `C(N - l + 1, m + 1) - C(N - r, m + 1)`. Do this for `k` from 0 to n - 1. Precompute factorials up to N, so one pair costs n steps.

## Writing The Solution

Read the input, call `expectedBouts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:akhara-draw-expected-team-bout-run]]

The time complexity is O(N + q · n), N = 2^n and the extra space is O(N).

Common mistake: looping over every rank of the range, or counting wins in place of bouts.

**Count each round on its own, and sum binomials in one step.**
