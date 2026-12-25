## Problem

**Count the pairs whose distance is within both ranges.**

```text
Input       Output
5           6
1 3 1 2 4
1 2
2 3
3 4
4 5
```

Six pairs satisfy both ranges. For example, dishes 1 and 3 are 2 apart but both have range 1.

## Understand The Problem

- Both conditions together say: distance at most `min(r[u], r[v])`.
- The distance counts tunnels, and the tree may be a long line or a big star.
- The answer can be near 800 million, so check that your number type can hold it.

> **Note:** A range of 0 reaches no other dish.

## Coming Up With The Solution

### Example 1: a star

Take a middle dish with range 1 and three leaves with ranges 1, 2 and 2. The middle can talk to all three leaves. The two leaves with range 2 are 2 apart and can talk. The leaf with range 1 cannot reach other leaves. That gives 4 pairs.

**Why this example?** It shows that the smaller range decides.

### Brute force

Walk the tree from every dish. With 40000 dishes and large ranges this is about 5 billion visits.

### Optimal

Take a centroid. A pair whose way passes it has distance `d[u] + d[v]`. Sort the dishes of the piece by range, largest first. When dish `v` comes, the earlier ones have ranges at least `r[v]`, so only `d[u] + d[v] <= r[v]` is left: count earlier depths up to `r[v] - d[v]` with a Fenwick tree or a sorted list. Pairs from one branch were counted by mistake, so run the same count on each branch and subtract. Recurse into the pieces; there are about `log n` levels.

## Writing The Solution

Read the input, call `talkingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:operators-who-can-talk-both-wa-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: forgetting the subtraction, or sorting the ranges the wrong way.

**A condition with a minimum of two values is easy after sorting by that value.**
