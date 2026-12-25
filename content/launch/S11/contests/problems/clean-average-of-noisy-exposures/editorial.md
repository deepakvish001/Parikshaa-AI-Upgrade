## Problem

**For each stretch, keep the values within k times D of the middle value M, and report their count and sum.**

```text
Input               Output
6 2                 4 46
10 12 11 50 13 49   2 99
1 5 3
4 6 2
```

In the first request the middle value is 12 and half of the values are within 1 of it, so the far value 50 is dropped.

## Understand The Problem

- `M` is the h-th smallest of the stretch, with `h = ⌈c / 2⌉`.
- `D` is the smallest distance such that at least `h` values lie within it of `M`.
- The kept values form one range of values, `[M - kD, M + kD]`.

> **Note:** The distances are never stored anywhere. They must be read from the sorted order itself.

## Coming Up With The Solution

### Example 1: a tight pair and one far value

Take 2, 10, 11 with k = 2. Here h = 2 and M = 10. The blocks of two sorted neighbours are (2, 10) with reach 8 and (10, 11) with reach 1. So D = 1, and the values from 8 to 12 stay: two exposures, sum 21.

**Why this example?** It shows that D is the best of all blocks of h neighbours that contain M.

### Brute force

Sort every stretch and then its distances. With 10000 requests over 70000 exposures this is about a billion element steps and more.

### Optimal

Build a persistent segment tree over the sorted values, one version per prefix, holding counts and sums. Two versions give the tree of any stretch, so the t-th smallest value costs one walk down. The h values nearest to `M` are h neighbours in sorted order starting at some p. The left distance `M - s[p]` shrinks and the right distance `s[p+h-1] - M` grows as p moves right. Binary search the first p where the right one is at least the left one, and compare with p - 1. Finally walk down twice for the count and sum in `[M - kD, M + kD]`.

## Writing The Solution

Read the input, call `clippedTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clean-average-of-noisy-exposur-run]]

The time complexity is O((n + q log n) log n) and the extra space is O(n log n).

Common mistake: computing `k × D` in 32 bits. It can reach ten billion.

**Distances from the median form a block in sorted order, so search the block, not the distances.**
