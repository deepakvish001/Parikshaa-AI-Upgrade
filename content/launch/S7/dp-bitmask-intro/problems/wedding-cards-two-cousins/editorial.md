## Problem

**Split the houses between two riders so that the slower one is back as early as possible.**

```text
Input   Output
2       10
0 4 5
4 0 6
5 6 0
```

One rider for both houses needs 15. With one house each, the times are 8 and 10, so the answer is 10.

## Understand The Problem

- `t[a][b]` is the ride from `a` to `b`, with home as point 0.
- Each rider makes one round trip through the houses given to him.
- The value to lower is the larger of the two trip times.

> **Note:** A rider with no house has time 0, so one rider may do all the work.

## Coming Up With The Solution

### Example 1: two houses on opposite sides

Take 2 houses with home to each costing 3 and each back costing 3, and 20 between the houses. One rider needs 3 + 20 + 3 = 26. Two riders need 6 each. The answer is 6.

**Why this example?** Here sharing helps a lot, while for houses close together and far from home it helps very little.

### Brute force

Try each order of the houses and each cut point. For 14 houses that is over a trillion cases.

### Optimal

First run one table `dp[mask][last]`, the fastest ride from home through `mask` ending at `last`. Adding the ride home and taking the minimum gives `trip[mask]`. All groups are filled by this single run. Then, for each `m`, one rider takes `m` and the other the rest: keep the smallest `max(trip[m], trip[full − m])`.

## Writing The Solution

Read the input, call `laterReturn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-cards-two-cousins-run]]

The time complexity is O(2^n · n^2) and the extra space is O(2^n · n).

Common mistake: computing the best single tour and halving it. A tour cannot be cut into two equal round trips for free.

**Solve every subset once, then combine a set with its complement.**
