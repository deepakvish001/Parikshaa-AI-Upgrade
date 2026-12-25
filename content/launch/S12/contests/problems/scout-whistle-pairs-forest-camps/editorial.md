## Problem

**Count the pairs of camps whose distance is at most both reaches.**

```text
Input     Output
4         3
5 9 3 6
1 2 2
2 3 3
2 4 4
```

Camp 2 is next to all others, and its reach is 9. Each leaf is within its own reach of camp 2, so three pairs count, and no two leaves are close enough.

## Understand The Problem

- `r[i]` belongs to the scout at camp `i`.
- A pair needs `dist ≤ r[u]` and `dist ≤ r[v]`.
- There can be about 4.5 * 10^8 pairs, so they must be counted in groups.

> **Note:** The paths form a tree, so there is exactly one route between two camps.

## Coming Up With The Solution

### Example 1: a short line

Take a line of three camps with both paths of length 2 and reaches 4, 2, 1. The first two camps are 2 apart, and both reach it. The other pairs need a reach of at least 2 and 4 from the last camp, which has 1. The answer is 1.

**Why this example?** One scout with a short whistle blocks two pairs.

### Brute force

Walk the tree from every camp and test each pair. With 30000 camps that is 4.5 * 10^8 pairs.

### Optimal

The condition is `dist ≤ min(r[u], r[v])`. Take the centroid of the tree and let `d` be the distance from it. Pairs in different branches have `dist = d[u] + d[v]`. Sort the nodes by reach, largest first. When `u` is read, every earlier node has a reach at least `r[u]`, so only `d[v] ≤ r[u] - d[u]` is left to check: a sorted list or a Fenwick tree counts it. This also counts pairs from one branch, so run the same count on each branch alone and subtract. Then remove the centroid and solve each part. Each node is in O(log n) parts.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scout-whistle-pairs-forest-cam-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: sorting with the smallest reach first, which tests the larger reach and counts pairs where only one side hears.

**A condition with a minimum of two values becomes a single condition when you process in order of that value.**
