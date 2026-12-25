## Problem

**Find the exact time of the k-th moment at which two vote totals become equal.**

```text
Input   Output
3 2     10 3
10 1
6 3
0 4
```

The three pairs meet at 2, 10/3 and 6. In order, the second one is 10/3.

## Understand The Problem

- Each total is a straight line, and an overtake is where two lines cross after time 0.
- Lines through one point give one overtake per pair.
- Identical lines never overtake, and lines of equal speed never meet.

> **Note:** There can be 200 million pairs, so the times cannot be listed.

## Coming Up With The Solution

### Example 1: two close times

Take lines (6, 0), (0, 2), (5, 0) and (0, 1). The crossings are at 2.5, 5, 3 and 6. Sorted they are 2.5, 3, 5, 6. At T = 4 the order has two reversed pairs, so the 3rd crossing is later than 4.

**Why this example?** It shows that one number T splits the crossings, and counting on one side needs only the order at T.

### Brute force

Compute all pair times as fractions and sort them. That is O(n^2 log n) time and O(n^2) memory, far too much for 20000 lines.

### Optimal

Sort by (a, b). At time T, a pair has crossed exactly when its order is reversed or tied, so count such pairs with a merge sort and subtract the pairs of identical lines. The count grows with T, so binary search T = m / 2^28. A time has denominator at most 10^4, so two different times differ by at least 10^-8, more than one grid cell. The last cell holds one overtake time: the first q with m·q mod 2^28 < q gives it.

## Writing The Solution

Read the input, call `kthOvertake`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-overtake-on-counting-night-run]]

The time complexity is O(n log n · log(max a · 2^28)) and the extra space is O(n).

Common mistake: Using floating point for the answer, or counting strict inversions only, which misses a crossing exactly at T.

**To select the k-th crossing, count inversions and binary search on the time.**
