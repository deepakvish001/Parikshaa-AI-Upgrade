## Problem

**For each written claim, decide whether the rounded table proves it, rules it out, or leaves it open.**

```text
Input              Output
1                  -1
2 2 6              1
1 0                1
80.0 91            0
75.0 90            -1
points 0 0 1 5     1
points 0 0 1 4.9
better 0 0 1 5
cut 0 0 1 21
best 1 0 0 0
wins 0 0 1 1
```

80.0 and 75.0 look 5 points apart, but the true gap may be 4.9. So "at least 5 points" is open, while "at least 5 percent better" is proved.

## Understand The Problem

- Points, percent better and percent fewer errors are three different numbers for the same pair.
- Half a unit counts on both sides of a gap, so a gap of two values with 1 decimal is known only to 0.1.
- Accuracies stop at 100, so a printed 100.0 can hide an error of 0.

> **Note:** With 97 against 96 (no decimals) the error cut can be anything from 0 to 44 percent. The nearer to 100, the more the hidden digits matter.

## Coming Up With The Solution

### Example 1: 90 against 80, no decimals

The claim is "cuts errors by 50 percent". Worst table: 89.5 and 80.5, errors 10.5 and 19.5, a cut of 46 percent. Kindest: 90.5 and 79.5, errors 9.5 and 20.5, a cut of 54 percent. So the table cannot tell.

**Why this example?** Printed errors 10 and 20 make the claim look exactly true.

### Brute force

Try each end of every value. It is right for one pair, but an average over 10 sets has 20 hidden values and a million corners.

### Optimal

Every kind gets easier when `A` rises and when `B` falls; for `cut` move all `B` to one side to see it. So check two tables only: `a` low with the rest high, and the reverse. Multiply out and compare whole numbers, since many claims sit exactly on an end.

## Writing The Solution

Read the input, call `judge_claims`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((r + q) c) and the extra space is O((r + q) c).

Common mistake: Giving the errors of `b` one value in the gain and another in the divisor. It is one number.

**Before you believe a claim, ask what the digits you cannot see would have to be.**
