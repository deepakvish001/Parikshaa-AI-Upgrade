## Problem

**For every ground radius, count the lamp discs inside it and the ones partly on it.**

```text
Input     Output
4 3 0 0   2 2
3 4 1     3 1
0 0 2     1 1
6 0 2
1 1 1
4 6 2
```

The distances from the mandap are 5, 0, 6 and about 1.41. With radius 4, only lamps 2 and 4 fit: 0 + 2 and 1.41 + 1 are at most 4. The other two still reach the ground.

## Understand The Problem

- Let `d` be the distance from the mandap to a lamp centre.
- The disc is inside when `d + r ≤ R`.
- The two discs share a point when `d ≤ R + r`, and partly means this without being inside.

> **Note:** `d²` is an integer and can be near 8·10^18, so keep it in a 64-bit number.

## Coming Up With The Solution

### Example 1: a distance that is not a whole number

A lamp at (2,2) with `r = 1` from the mandap at (0,0): `d²` = 8, so `d` is about 2.83 and `D` = 3. It is inside from radius 4, and it meets the ground from radius 2.

**Why this example?** The exact distance never appears, yet both thresholds are exact.

### Brute force

Test every lamp for every radius. That is 225 million tests, too slow.

### Optimal

For an integer `m`, `d ≤ m` holds exactly when `D ≤ m`, where `D` is `d` rounded up. Put `m = R − r` for inside and `m = R + r` for meeting. So lamp `i` is inside exactly when `D + r ≤ R`, and meets the ground exactly when `D − r ≤ R`. Every inside lamp also meets. Sort both lists, binary search each `R`, and partly is meeting minus inside. Get `D` from an integer square root and correct it by one step.

## Writing The Solution

Read the input, call `lampRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-festival-lamp-rings-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: taking a decimal square root of a huge number, or rounding the distance down.

**Turn each circle into one integer threshold, then sort and search.**
