## Problem

**Find the k-th smallest of the shorter-way distances between all pairs of doors on a circle.**

```text
Input       Output
4 20 3      6
1 18 4 11
```

With L = 20 and doors 1, 4, 11, 18, the walks in sorted order are 3, 3, 6, 7, 7, 10. The third one is 6.

## Understand The Problem

- Each pair has two ways round; only the shorter one counts, so no walk is above L/2.
- Every pair is in the list once, even pairs with equal walks.
- There can be 3.2 · 10^9 pairs, more than a 32-bit int holds.

> **Note:** Binary search never tests D as large as L/2 itself: it only returns it when every smaller D fails.

## Coming Up With The Solution

### Example 1: a corridor where one pair goes over the end

L = 12, doors 0, 3, 11. Walks are 3, 1 and 4. To count pairs within 3, the doors written twice are 0 3 11 12 15 23. From 0 we reach 3, from 3 nothing, from 11 we reach 12. That is 2 pairs.

**Why this example?** The pair 11 and 0 is found only because the doors are written a second time with L added.

### Brute force

List all pairs and sort. 80000 students give over 3 billion pairs.

### Optimal

The number of pairs within D only grows with D, so binary search the smallest D with at least k pairs. For D under L/2 a pair can be within D forward from at most one of its ends, so count forward only. One pointer moves through the doubled sorted list.

## Writing The Solution

Read the input, call `kthWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-hostel-kth-shortest-walk-run]]

The time complexity is O(n log L) and the extra space is O(n).

Common mistake: assuming the near doors are only the next half of the students.

**To pick the k-th of too many numbers, count how many are at most D.**
