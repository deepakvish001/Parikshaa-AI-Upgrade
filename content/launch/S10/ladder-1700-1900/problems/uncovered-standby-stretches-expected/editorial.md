## Problem

**Find the expected number of maximal runs of uncovered days.**

```text
Input    Output
5 3      549034395
1 2 50
4 5 20
2 4 50
```

Only days 1, 3 and 5 can start a gap here, with chances 1/2, 1/4 and 1/10.

## Understand The Problem

- A day is uncovered only if every pilot booked on it is sick.
- A pilot's sickness covers the whole booking, so neighbouring days are not independent.
- Days with the same pilots are uncovered together.

> **Note:** With `p = 0` the chance is zero, and zero has no inverse.

## Coming Up With The Solution

### Example 1: two bookings that overlap

Take 4 days with bookings 1 to 2 and 2 to 3, both `p = 50`. The chances for days 1 to 4 are 1/2, 1/4, 1/2 and 1. Days 1 and 2 are both uncovered with chance 1/4, days 2 and 3 with 1/4, days 3 and 4 with 1/2. The starts are 1/2, 0, 1/4 and 1/2, so the answer is 5/4.

**Why this example?** It shows that the chance of two days together needs the union of their pilots, not a product of two chances.

### Brute force

Try all sets of sick pilots and count the gaps in each. That is 2^30000 sets.

### Optimal

By linearity, add for every day the chance that a gap starts there. That is the chance of day `d` uncovered minus the chance of `d-1` and `d` both uncovered. The pilots of both days are those of `d-1` plus those starting at `d`. So only starts and ends of bookings give a non-zero term. Sweep them, keep the product of non-zero chances and a count of zeros.

## Writing The Solution

Read the input, call `expectedStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:uncovered-standby-stretches-ex-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Multiplying the two days' chances as if the days were independent, or dividing by a zero chance.

**Count where things begin, and expectation turns into a sum of small local chances.**
