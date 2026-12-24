## Problem

**Count the roads that lie on both bus ways.**

```text
Input               Output
9                   3
1 2 3 4 5 6 7 8 9
8 3 9 6
```

In sample 1 both buses climb from stand 4 to the top and go down to stand 3. That part has 3 roads: 4-2, 2-1 and 1-3. The first and last roads of each trip differ.

## Understand The Problem

- A road is one link between a stand and its parent.
- Every stand except the top has one road above it, so the stand can name the road.
- Meeting at a stand is not sharing a road.

> **Note:** The shared part of two ways in a tree is one unbroken stretch, but you need not find its ends to count it.

## Coming Up With The Solution

### Example 1: a crossing only

Take `1 2 3 4 5 6 7`, trips 4 to 3 and 5 to 1. The first way uses the roads above 4, 2 and 3. The second uses the roads above 5 and 2. Only the road above 2 is in both, so the answer is 1.

**Why this example?** Stands 2 and 1 are on both ways, two stands but one road.

### Brute force

Check each road against both ways by climbing again for every check. About 10^8 steps on a long line.

### Optimal

For a way from `x` to `y`, write both upward lists and remove the stands they share at the top end. What remains are the lower ends of exactly the roads of the way. Do this for both trips, put one into a set, and count how many of the other are in it. Everything is linear.

## Writing The Solution

Read the input, call `sharedRoads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:roads-both-bus-trips-use-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting shared stands. Two ways that only cross give 1 instead of 0.

**Naming each edge by its child turns a path into a simple set.**
