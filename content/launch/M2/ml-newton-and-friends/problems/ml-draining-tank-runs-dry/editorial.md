## Problem

**Fit the three numbers of a draining tank by solving one straight-line fit after another, and say when the tank is dry.**

```text
Input         Output
1             2.500000000 1.500000000 0.500000000 1.666666667
4 1 2 1 0     7.500000000 0.562500000
0 1 2 3
6.5 1.5 0 1
```

The two readings of the empty tank settle c, and the two others settle r and k: each changes by 0.5. The sum of squares falls from 7.5 to 0.5625.

## Understand The Problem

- The step fits the misses that are left, not the readings themselves.
- The three changes are found together, because they share the same readings.
- The returned sums include the start.

> **Note:** Taking roots of the readings to get a straight line does not work here: the gauge error c spoils the root, and small heights would count too much.

## Coming Up With The Solution

### Example 1: a two-reading idea

Suppose c is known to be 0, r = 3, k = 1, with readings 10 at time 0 and 5 at time 1. The model says 9 and 4, so both misses are 1. The rows are (6, 0) and (4, -4). From the first, r changes by 1/6. From the second, 4/6 - 4 times the change of k is 1, so k changes by -1/12.

**Why this example?** Two rows and two unknown numbers can be solved by hand, and the minus sign of the k column is easy to check.

### Brute force

Add nine products a reading and solve three equations with determinants. It is the same plan, but 50,000 readings and 20 steps need more than ten million plain multiplications.

### Optimal

With u = max(0, r - k t) the slopes are 2u, -2tu and 1. For an empty tank u is 0, so the first two vanish by themselves. Stack the three columns, solve least squares against the present miss and add the change.

## Writing The Solution

Read the input, call `fit_tank`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · steps) and the extra space is O(n).

Common mistake: Using the max in the height but not in the slopes. Readings of the empty tank then push r and k for no reason.

**Replace the curve by a straight-line copy, fit the copy, and take a new copy at the new place.**
