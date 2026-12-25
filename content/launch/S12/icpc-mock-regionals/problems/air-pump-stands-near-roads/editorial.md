## Problem

**Choose stands of least total cost so that every road has an end with a stand or next to one.**

```text
Input     Output
4         1
9 9 1 9
1 2 3
```

A stand at junction 3 costs 1 and makes junctions 2, 3 and 4 near. The only other road, 1 to 2, is served by junction 2.

## Understand The Problem

- A stand serves roads up to one step away.
- A junction may stay far from all pumps, if all its neighbours are near.
- With one junction the cost is 0.

> **Note:** Parents have smaller numbers, so going from `n` to 1 handles children first.

## Coming Up With The Solution

### Example 1: a line of five junctions

Take a line 1-2-3-4-5 with all costs 1. A stand at 3 makes 2, 3 and 4 near. Roads 1-2 and 4-5 have a near end. So the cost is 1, and the two ends are far.

**Why this example?** It shows that not every junction has to be near.

### Brute force

Try all `2^n` sets and check each. With 60000 junctions this is impossible.

### Optimal

Keep four costs for the subtree of `v`. **Stand**: each child takes the best of stand, near through a child, near through its parent. **Near through a child** (no stand): each child takes stand, near through a child, or far, and at least one takes stand; add the cheapest upgrade. **Near only through the parent**: each child takes near through a child or far. **Far**: every child must be near through its own child. The root takes the best of stand, near through a child and far.

## Writing The Solution

Read the input, call `cheapestStands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:air-pump-stands-near-roads-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: asking every junction to be near. That solves another problem and pays too much.

**When a rule is about edges, ask which pairs of vertex states may touch.**
