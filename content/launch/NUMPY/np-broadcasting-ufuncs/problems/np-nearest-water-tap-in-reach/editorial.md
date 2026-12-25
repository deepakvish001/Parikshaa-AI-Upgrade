## Problem

**For every stall, which tap that can reach it is the closest one?**

```text
Input     Output
1         0 1
2 2       1 4
0 0
10 0
1 0 5
12 0 20
```

In sample 1 stall 0 is next to tap 0 at distance 1. Stall 1 is 9 away from tap 0, more than its hose of 5, so only tap 1 counts, at squared distance 4.

## Understand The Problem

- Each tap has its own limit, so the limit belongs to the columns.
- A tap that does not reach must not take part in the minimum.

> **Note:** compare `d2 <= r * r`; both sides are whole numbers and no square root is needed.

## Coming Up With The Solution

### Example 1: a close tap with a short hose

Put a stall at the origin, tap 0 two steps away with a hose of 1, and tap 1 five steps away with a hose of 6. The table row is `4, 25`. The limits squared are `1, 36`. Only the second entry passes, so the row becomes a huge number and 25, and `argmin` picks tap 1.

**Why this example?** choosing the closest first and checking later would answer that no tap works.

### Brute force

For every stall loop over every tap, skip those that do not reach, and keep the smallest squared distance. A strict `<` keeps the first index on ties.

### Optimal

Subtract `taps` from `stalls[:, np.newaxis, :]` after casting to `int64`, square, and sum over axis 2. `reach * reach` broadcasts along the columns. `np.where` puts the largest `int64` where the hose is short. Then `argmin` and `min` work along axis 1, and `argmin` already returns the first index among equals. A row whose minimum is still the huge number gets `-1 -1`.

## Writing The Solution

Read the input, call `nearest_tap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * m * n) and the extra space is O(m * n).

Common mistake: leaving the coordinates in `int32`, where a square above two billion wraps to a wrong number.

**Mask out what is not allowed before taking the minimum, not after.**
