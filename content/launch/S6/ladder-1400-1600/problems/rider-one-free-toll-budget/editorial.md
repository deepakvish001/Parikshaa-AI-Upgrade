## Problem

**Find the smallest budget that makes at least k spots reachable when the biggest toll of each trip is free.**

```text
Input   Output
6 5     4
1 10
2 4
1 6
4 2
3 3
```

The costs are 0, 0, 4, 0, 2 and 7. The fifth smallest is 4, so budget 4 reaches five spots.

## Understand The Problem

- The pass is used again for every trip, and each trip picks its own road.
- Only the sum and the largest toll of a path matter.
- The kitchen counts as one of the spots.

> **Note:** Parents come before children, so one forward loop fills the values.

## Coming Up With The Solution

### Example 1: a big toll close to the start

Take a line with tolls 9, 2 and 5. The trips cost 0, then 11 - 9 = 2, then 16 - 9 = 7. With the kitchen the costs are 0, 0, 2, 7. For k = 3 the budget is 2.

**Why this example?** The free road stays the same for later spots until a bigger toll appears.

### Brute force

Walk back from every spot and collect the tolls. On a long road of 40000 spots that is 800 million steps.

### Optimal

A path sum is the parent sum plus the new toll. A path maximum is the larger of the parent maximum and the new toll. The cost is their difference. After one pass, "at least k spots" is just the k-th smallest cost, so sort and take it.

## Writing The Solution

Read the input, call `smallestBudget`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rider-one-free-toll-budget-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: making the last road free, or thinking the pass makes one road free for everybody.

**Carry the two numbers you need down the tree, then sort.**
