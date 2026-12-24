## Problem

**Find the best joy minus walking when all three halls must be visited.**

```text
Input   Output
3 2     13
9 1 1
8 2 1
7 1 6
```

Taking halls 1, 2 and 3 on the three days gives 17 joy and two walks, so 13. Staying in hall 1 gives more, 24, but breaks the promise.

## Understand The Problem

- `joy[i]` has three numbers, one for each hall.
- `walk` is paid on each change of hall.
- Every hall must appear at least once.

> **Note:** The promise is about the whole festival, so the state must remember which halls were already used.

## Coming Up With The Solution

### Example 1: the hall nobody likes

With walking cost 1 and every day worth 9, 8 and 0, the critic stays mostly in hall 1. One day each must still go to halls 2 and 3, and the order of those days changes the number of walks.

**Why this example?** It shows that a forced visit has a price, and the plan must choose where to pay it.

### Brute force

Try all 3 to the power n plans and keep the good ones. That is hopeless beyond a few days.

### Optimal

Keep `dp[mask][h]`: the best total when the visited set is `mask` and today's hall is `h`. From each state go to every hall `g`, pay `walk` if `g` differs from `h`, add the joy and put `g` in the mask. Only 24 states exist, so the work per day is tiny. The answer is the best of `dp[7][h]`.

## Writing The Solution

Read the input, call `bestFestival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:film-critic-three-halls-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: taking the best state of any mask. Only mask 7 keeps the promise.

**A small "which ones have I used" set fits neatly into the state.**
