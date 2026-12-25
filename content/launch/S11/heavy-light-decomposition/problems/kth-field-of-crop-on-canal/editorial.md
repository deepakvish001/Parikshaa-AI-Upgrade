## Problem

**For each query, find the k-th gate of one crop on the route from a to b, in travel order.**

```text
Input           Output
7 5             2
1 1 2 2 3 3     1
2 1 1 1 2 1 3   3
4 6 1 2         5
4 6 2 1         -1
6 4 1 2
5 5 2 1
4 6 1 5
```

The route from 4 to 6 climbs 4, 2, 1 and then goes down 3, 6. Crop 1 is at 4, 2, 3 and 6, so the second is 2.

## Understand The Problem

- `crop[i]` is the crop watered by gate `i`.
- Both end gates belong to the route.
- Order matters: swapping `a` and `b` changes which gate is k-th.

> **Note:** Nothing changes between queries, so no updating structure is needed. Sorted lists are enough.

## Coming Up With The Solution

### Example 1: a route that bends

Take gates 1, 2, 3 in a line under one another, and gate 4 also under gate 1. All grow crop 5. From 3 to 4 the order is 3, 2, 1, 4, so the third such gate is 1. From 4 to 3 the order is 4, 1, 2, 3, so the third is 2.

**Why this example?** The same route gives two answers, so the direction has to be kept.

### Brute force

Write down the route and filter it. A route can have 30000 gates and there are 20000 queries, far too slow.

### Optimal

Number the gates so that each heavy chain has consecutive numbers. A route is then a few blocks of numbers. For every crop store the numbers of its gates in increasing order. The gates of crop c inside one block are a slice of that list, found with two binary searches. Go through the blocks in travel order: if the slice has fewer than k gates, subtract its size from k and move on. Otherwise the answer is in this slice. While climbing, travel goes from large numbers to small, so take the k-th from the end. The blocks on the way down were found bottom first, so reverse them.

## Writing The Solution

Read the input, call `kthGates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-field-of-crop-on-canal-run]]

The time complexity is O(n + q log² n) and the extra space is O(n).

Common mistake: reading every block from its small end.

**A path is a few ordered ranges; a sorted list per value answers ranges without a segment tree.**
