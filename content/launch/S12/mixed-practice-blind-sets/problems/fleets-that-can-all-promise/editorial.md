## Problem

**Find the largest x such that the row splits into enough fleets, each with at least half of its boats at x or more.**

```text
Input         Output
6 2 2         7
7 3 2 8 9 1
```

The two fleets 7 3 and 2 8 9 1 both keep 7, while no cutting keeps 8.

## Understand The Problem

- A fleet is a block of neighbours with at least L boats.
- At least k fleets means more is allowed.
- Half is rounded up for odd fleets, because 2 times strong must reach the length.

> **Note:** If k times L exceeds n the answer is -1; otherwise the smallest power is always a valid promise.

## Coming Up With The Solution

### Example 1: a cut that must wait

With x fixed, take strong, weak, weak, strong, strong and L = 2. The prefix sums are 0, 1, 0, -1, 0, 1. A cut after place 2 has sum 0, which is fine. From there the last three boats add 1, so two fleets exist.

**Why this example?** The first fleet must take both weak boats only if the rest can pay for them.

### Brute force

For every possible x, run a DP over all pairs of start and end of a fleet. That is cubic in n for all values together.

### Optimal

A larger x only turns strong boats into weak ones, so binary search over the sorted powers. For one x, a fleet from j+1 to i is fine when P[i] is at least P[j]. So dp[i] is one plus the best dp[j] with j at most i-L and P[j] not above P[i]. Insert dp[i-L] into a Fenwick tree at position P[i-L], then ask the maximum up to P[i]. The promise x works when dp[n] reaches k.

## Writing The Solution

Read the input, call `bestPromise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fleets-that-can-all-promise-run]]

The time complexity is O(n log n log n) and the extra space is O(n).

Common mistake: cutting greedily at the first possible place, which can leave a last part that is too weak.

**A median condition becomes a prefix-sum order after plus and minus ones.**
