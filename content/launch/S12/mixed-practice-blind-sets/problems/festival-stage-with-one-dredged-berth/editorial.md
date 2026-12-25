## Problem

**Find the largest length times second smallest depth over stretches of at least two berths.**

```text
Input       Output
5           20
2 6 1 5 5
```

In `2 6 1 5 5` the last four berths have second smallest depth 5, which gives 20.

## Understand The Problem

- Dredging is only worth using on the shallowest berth of the stage.
- After it, the second smallest depth of the stretch is the one that counts.
- Ties are fine: two equal smallest depths give that same value.

> **Note:** The usual largest-rectangle scan looks at the smallest bar; here it must look at the second smallest.

## Coming Up With The Solution

### Example 1: stepping over one shallow berth

Take depths `7 7 2 7`. Without dredging the best is 14 from the first two berths, or 8 from all four. Deepening the berth of depth 2 lets all four count at 7, so the score is 28.

**Why this example?** One shallow berth splits the harbour, and the dredger is what joins the two parts.

### Brute force

Take every stretch and find its second smallest depth. About 1.8 billion stretches for 60000 berths.

### Optimal

Fix the berth that is second smallest, breaking ties by position. The stretch may hold at most one berth before it in this order. So it ends just before the second shallower berth on one side and just before the first on the other. Put all berths in a linked list and remove them from the last in the order to the first. When a berth is removed, only itself and shallower ones remain, so its neighbours and their neighbours are exactly the four berths needed.

## Writing The Solution

Read the input, call `biggestStage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:festival-stage-with-one-dredge-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: stepping over a shallow berth on both sides at once, which uses the dredger twice.

**Allowing one exception means keeping the two nearest smaller items on each side.**
