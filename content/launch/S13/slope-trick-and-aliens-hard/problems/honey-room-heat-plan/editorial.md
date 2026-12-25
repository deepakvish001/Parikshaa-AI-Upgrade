## Problem

**Choose a temperature for every batch so that spoiled honey and heating together cost the least.**

```text
Input       Output
5           8
6 3 5 9 4   6 5 5 5 4
2 1 3 1 2
1 2 1 1
```

Going 6, 5, 5, 5, 4 costs 2 for the changes, 2 for batch 2 and 4 for batch 4. No plan is below 8.

## Understand The Problem

- Print the loss and one plan; any best plan is fine.
- The start temperature is free, only the changes between batches cost money.
- With one batch the loss is 0.

> **Note:** Temperatures above the highest or below the lowest best value never help, so the range is no limit.

## Coming Up With The Solution

### Example 1: a heavy batch in the middle

Best values 5, 9, 5, weights 1, 4, 9, each change costs 2. After batch 1 the slopes are -1 and 1. Batch 2 makes them -5 at the far left and 5 at the far right. Cutting to 2 on both sides puts both cuts at 9. So batch 2 is at 9, even though batch 3 is at 5.

**Why this example?** The cuts tell the best place of a batch for every possible next temperature.

### Brute force

A table over all temperatures for every batch. With 40000 different values this is 1.6 billion entries.

### Optimal

The loss as a function of the last temperature is convex. Before the next batch, a slope steeper than `change[i]` is replaced by paying for the change. So cut pieces from both outer ends until the slopes fit. A new batch adds a bend point of size `2 * weight[i]`. Every piece is cut once. Store the last cut place on each side. Then walk back: the temperature is the next one, clamped between the two places.

## Writing The Solution

Read the input, call `heatPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honey-room-heat-plan-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking the lowest point of each step as its temperature. The best choice depends on the next batch.

**A price for change does not move bend points; it cuts slopes.**
