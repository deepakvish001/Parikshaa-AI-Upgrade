## Problem

**Give the mean and the variance of every asked stretch of a long list of readings.**

```text
Input                 Output
1                     5.000000 5.000000
4 3                   7.000000 1.000000
4.00 6.00 8.00 2.00   2.000000 0.000000
0 1 3
3 2 3
```

The four readings 4, 6, 8, 2 have mean 5, and their squared distances add up to 20, so the variance is 5.

## Understand The Problem

- Both ends `a` and `b` belong to the stretch.
- The variance is divided by the number of readings.
- Readings may be huge, but inside a case they lie within 100 of each other.

> **Note:** A `float64` keeps about 16 digits. The square of a million has 13 of them before the point, and a running sum of 40000 such squares needs 17.

## Coming Up With The Solution

### Example 1: three readings

Take 101, 103, 108. Their mean is 104, so the small numbers are -3, -1, 4. The running sums are 0, -3, -4, 0 and for the squares 0, 9, 10, 26. For the last two readings: sum 0 - (-3) = 3, squares 26 - 9 = 17. The mean is 1.5 + 104 = 105.5 and the variance is 8.5 - 2.25 = 6.25.

**Why this example?** The two readings 103 and 108 are 2.5 away from 105.5, and 2.5 squared is 6.25, so the short way agrees.

### Brute force

Add each stretch from the start. With 30000 stretches of up to 150000 readings that is over four billion steps.

### Optimal

Moving all readings by the same amount does not change how far they are from their mean. So first take the mean of the whole list away; what is left is at most 100 in size. Make running sums of these numbers and of their squares, with a 0 in front. Each stretch is then one difference of each, and its mean gets the taken amount back.

## Writing The Solution

Read the input, call `window_stats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n + q).

Common mistake: Squaring the raw readings. The formula is right on paper, yet the answers near a million can be wrong by whole units.

**Centre first, then sum: small numbers keep their digits.**
