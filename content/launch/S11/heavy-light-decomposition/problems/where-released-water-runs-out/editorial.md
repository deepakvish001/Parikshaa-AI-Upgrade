## Problem

**For each release, print the first junction on the route that cannot be served in full, with droughts raising the needs of whole subtrees.**

```text
Input         Output
6 5           0
1 1 2 2 3     3
3 2 4 1 5 2   3
1 4 6 20      1
1 4 6 9
2 3 5
1 4 6 14
1 3 4 11
```

The route from 4 to 6 needs 1, 2, 3, 4, 2. After 9 units are offered, 6 are used by the first three, so junction 3 runs short.

## Understand The Problem

- `need[i]` is what junction `i` takes, and droughts increase it for good.
- A release changes nothing. It only asks where the water would stop.
- A junction that uses exactly the last units is served.

> **Note:** The route has a direction. The same two ends give different answers when swapped.

## Coming Up With The Solution

### Example 1: a drought then a release

Take junctions 1, 2, 3 in a line, each needing 4. A drought of 2 at junction 2 makes the needs 4, 6, 6. Release 11 units from 3 to 1: junction 3 takes 6, 5 are left, and junction 2 needs 6, so the answer is 2.

**Why this example?** It shows that the drought reaches everything below junction 2, and that the count starts at the release end.

### Brute force

Walk the route and subtract one junction at a time, and add droughts junction by junction. Each can take 30000 steps, and there are 20000 queries.

### Optimal

Decompose the tree into heavy chains and number each heavy child right after its parent. Then every subtree is one range and every route is a few chain ranges. A Fenwick tree that supports range add and range sum handles droughts. For a release, take the ranges in travel order and subtract each whole sum from w while it fits. In the first range that does not fit, descend in the Fenwick tree to find the position. Going down the tree, find the first position where the sum from the range's start passes w. Going up, travel runs from the end of the range to its start, so find the last position whose sum to the end passes w. All needs are positive, so both searches are monotone.

## Writing The Solution

Read the input, call `waterRunsOut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:where-released-water-runs-out-run]]

The time complexity is O((n + q log n) · log n) and the extra space is O(n).

Common mistake: measuring an upward range from its top junction.

**A subtree and a path can share one numbering, and a Fenwick tree can search while it sums.**
