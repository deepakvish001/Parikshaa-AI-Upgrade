## Problem

**For every village, average each reading over its `k` nearest stations.**

```text
Input                 Output
1                     5.000000 28.000000 2.500000
4 2 3 2 2             35.000000 24.000000 5.000000
0 0 10.0 30.0 1.0
4 0 20.0 28.0 2.0
0 3 0.0 26.0 4.0
10 10 50.0 20.0 8.0
1 1
9 9
```

The village at (1, 1) is nearest to stations 0 and 2, so its rain is (10 + 0)/2 = 5. The far station with 50 mm plays no part.

## Understand The Problem

- `n` stations, `m` villages, `d` numbers for a place and `p` readings are four different sizes.
- The mean is taken for each reading alone.
- Places are whole numbers, so equal distances are exactly equal and the index rule is safe.

> **Note:** The estimate can never leave the range of the readings: a mean of known values does not go above the highest one.

## Coming Up With The Solution

### Example 1: a road with four stations

Stations at 0, 5, 9 and 20 with rain 8, 2, 4 and 40, a village at 6 and `k = 3`. The distances are 6, 1, 3 and 14. Stations 1, 2 and 0 are used: (2 + 4 + 8)/3 = 4.666667.

**Why this example?** The wet station at 20 is outside the three, so its 40 mm change nothing.

### Brute force

A loop over villages with a Python sort inside. A million pairs mean a million small sums and long sorts, several seconds of work.

### Optimal

Give the villages and the stations an axis each, so that one subtraction makes all pairs, shape `(m, n, d)`. Square and add over the last axis: `(m, n)`. Sort along the stations and keep `k` columns: `(m, k)`. Picking rows of `Y` with this table gives `(m, k, p)`, and the mean over the middle axis is the answer, `(m, p)`.

## Writing The Solution

Read the input, call `village_weather`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n log n) and the extra space is O(m n).

Common mistake: Taking the mean over the wrong axis. If `m`, `n` and `p` happen to be equal, no error appears and the numbers are wrong.

**Write the shape beside every line, and the right axis is the one that must go away.**
