## Problem

**Find the expected time until the float is d marks below its highest mark, or at the top, for every start.**

```text
Input   Output
4 2     332748121 2
1 1
1 1
1 1
```

From mark 3 it takes 2 minutes. From mark 2 it takes 2 minutes to leave the window, and with chance 2/3 the float is at 3 and needs 2 more: 10/3.

## Understand The Problem

- The high mark moves up with the float, so the lower limit moves too.
- The weights differ from mark to mark.
- Reaching mark `n` ends the experiment at once.

> **Note:** When the float reaches a new high mark, the past does not matter any more.

## Coming Up With The Solution

### Example 1: n = 3, d = 2, one start

Let mark 1 have weights 1 1 and mark 2 have 1 2. S is 0, 1, 2, 4 and t is 0, 0, -2, -9. From 2 the float leaves the window 0 to 3. The chance for the top is 2/4 = 1/2. The time is -2 + 9 · 1/2 + 0 = 5/2.

**Why this example?** With x for mark 1 and y for mark 2, the direct equations x = 1 + y/2 and y = 1 + 2x/3 also give y = 5/2.

### Brute force

For each high mark solve d equations. Even with a linear method this is n · d, more than 600 million steps with divisions.

### Optimal

Let S have increments S(i+1) - S(i) = v/u · (S(i) - S(i-1)). Its mean does not change in a minute, so the chance to leave (low, m + 1) at the top is (S(m) - S(low)) / (S(m+1) - S(low)). Let t have increments k(i) = v/u · (k(i-1) - 1) - 1. Its mean falls by 1 a minute, so the exit time is t(m) minus the mean of t at the exit. Then E(m) = time + chance · E(m+1), from the top down.

## Writing The Solution

Read the input, call `minutesUntilAlarm`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:float-far-below-high-mark-run]]

The time complexity is O(n log MOD) and the extra space is O(n).

Common mistake: using one window from s - d to n. The lower limit rises with the ring.

**Cut the walk at new maxima, and every piece is a simple window.**
