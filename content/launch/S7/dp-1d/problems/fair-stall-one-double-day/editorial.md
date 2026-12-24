## Problem

**Find the largest sum of one unbroken stretch, where one day inside it may count twice.**

```text
Input         Output
5             14
4 -2 6 -9 3
```

Days 1 to 3 are worth 4 - 2 + 6 = 8, and the banner on day 3 adds 6 more, giving 14.

## Understand The Problem

- The stretch has at least one day.
- The banner is optional.
- The banner doubles losses too, so it is used only on a good day.

> **Note:** With only losses the answer is the smallest loss, without the banner.

## Coming Up With The Solution

### Example 1: a loss between two gains

Take 2, -3, 5. After day 1: plain 2, used 4. After day 2: plain -1, used max(-6, -4, 1) = 1. After day 3: plain 5, used max(10, -1 + 10, 1 + 5) = 10. The answer is 10.

**Why this example?** It shows that the used state can come from a fresh start, from the plain state, or from an earlier used state.

### Brute force

Try every stretch and every banner day in it. With the sums recomputed each time, this is far too slow for 100000 days.

### Optimal

Look at stretches that end today. Without the banner, the best is either today alone or today added to yesterday's best plain stretch. With the banner, there are three cases: today alone doubled, yesterday's plain stretch plus today doubled, or yesterday's used stretch plus today once. Compute `used` before `plain`, so it sees yesterday's value. The answer is the largest value that either state ever has.

## Writing The Solution

Read the input, call `bestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-stall-one-double-day-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: choosing the best stretch first and doubling its biggest day afterwards, or forcing the banner even on losses.

**An optional one-time power becomes a second state: not used yet, or already used.**
