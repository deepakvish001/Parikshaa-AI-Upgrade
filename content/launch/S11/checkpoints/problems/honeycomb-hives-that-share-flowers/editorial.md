## Problem

**Count the pairs of hives whose visiting areas have a common cell.**

```text
Input    Output
4        2
0 0 1
2 0 1
2 2 1
-1 3 0
```

Only the pairs 1-2 and 2-3 are within the sum of their ranges, so the answer is 2.

## Understand The Problem

- The distance is `max(|da|, |db|, |da + db|)`.
- So a hive's area is an interval in `a`, in `b` and in `a + b`, all of half-width `r`.
- The answer can exceed 32 bits.

> **Note:** Two areas are apart exactly when one of the three pairs of intervals is apart.

## Coming Up With The Solution

### Example 1: too far in two directions

Hives at (0, 0) and (5, -1) with range 1. Along a they are 5 apart, more than 2. Along a + b they are 4 apart, also more than 2. Along b they are 1 apart. The pair is counted once for a, once for a + b, and removed once for the neighbouring pair of a and a + b: exactly one.

**Why this example?** It shows that simply adding the three counts counts some pairs twice.

### Brute force

Test every pair with the distance formula. It is quadratic.

### Optimal

Walk round the six directions a, a + b, b, -a, -(a + b), -b. Each value equals the sum of its two neighbours, so the directions in which a pair is too far form one unbroken arc of length at most three. An arc of k directions has k - 1 neighbouring pairs, so directions minus neighbouring pairs is exactly one per separated couple of hives. Opposite halves mirror each other, leaving three single counts and three double counts: (a, a+b), (a+b, b), (b, -a). A single count is a sort and binary search. A double count is a sweep over one start with a Fenwick tree on the other end.

## Writing The Solution

Read the input, call `sharingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honeycomb-hives-that-share-flo-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Trying to count pairs that are near in all three directions at once, which needs a three-dimensional structure.

**When the bad events of a pair are always contiguous on a circle, count events minus neighbouring events.**
