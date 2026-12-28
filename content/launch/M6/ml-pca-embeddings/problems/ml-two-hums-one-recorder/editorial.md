## Problem

**Make a cloud of two mixed signals round, then find the turn whose columns look least like a bell curve.**

```text
Input   Output
1       45.000000 4.000000
4 2     1.224745 0.000000
3 1     -1.224745 0.000000
-1 1    0.000000 1.224745
1 2     0.000000 -1.224745
1 0
```

The covariance is already 0, so stage 1 only scales. Turning by 45 degrees makes all values of a column equal in size, with g = -2 in both.

## Understand The Problem

- One column of `X` is one sensor, not one machine.
- `M` is symmetric, so there is no freedom of sign or order in `Z`.
- The angles stop before 90 degrees, where the two columns only swap places.

> **Note:** If both machines were bell curves themselves, every angle would look the same and nothing could be separated.

## Coming Up With The Solution

### Example 1: two switches

Two machines are each only -1 or 1. Alone, a column has mean of fourth powers 1 and g = 1 - 3 = -2. An equal mix has values -1.41, 0, 0, 1.41, fourth powers 4, 0, 0, 4 with mean 2, and g = 2 - 3 = -1. The unmixed turn scores 4, the mixed one 2.

**Why this example?** It shows that mixing brings g closer to 0.

### Brute force

Take the root of the 2 by 2 matrix by formula and add up powers in plain loops. With 20,000 readings and 360 angles that is over 7 million turned rows.

### Optimal

Along its eigenvectors C is only a list of variances. So M goes into those directions, divides by the standard deviations and comes back: E, times 1 / root, times the transpose of E. Then each angle needs a few array operations. The largest score is found first, and the first angle within the small margin wins.

## Writing The Solution

Read the input, call `separate_hums`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * m) and the extra space is O(n).

Common mistake: Leaving out the way back. The result is white too, but it is turned, and the best angle then changes.

**Whitening does half the work, and a turn away from the bell curve does the rest.**
