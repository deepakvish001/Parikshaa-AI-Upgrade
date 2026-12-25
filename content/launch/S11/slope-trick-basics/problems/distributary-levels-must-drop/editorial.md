## Problem

**Make every branch at least d_i below its feeder with the least total change.**

```text
Input       Output
4           3
10 12 8 7
1 1
1 1
2 2
```

Only reach 2 breaks the rule: it must be at most 9. Moving it from 12 to 9 costs 3, and reach 4 at 7 is still 2 below it. No choice is cheaper.

## Understand The Problem

- `p_i` is the feeder of reach i, and it has a smaller number.
- `d_i` is the smallest drop from the feeder to reach i. It can be 0.
- New levels may go below 0.

> **Note:** Going from the reaches with large numbers to reach 1 visits every branch before its feeder.

## Coming Up With The Solution

### Example 1: one feeder with two branches

Take a feeder at 4 with two branches at 8 and 9, all drops 0. Both branches must not be above the feeder. Raising the feeder to 8 costs 4, then branch 9 drops to 8 for 1, total 5. Raising it to 9 costs 5. Keeping it at 4 costs 4 + 5 = 9. So the answer is 5.

**Why this example?** Neither lowering only nor raising only is best, and it depends on how many branches push.

### Brute force

A table of reaches against levels. With levels up to 10^9 it cannot be built.

### Optimal

Let F(x) be the cheapest work of a subtree when its top reach is at most x. F is convex and never rises, so a max-heap of the points where its slope changes describes it. Children's functions add by merging heaps. Their limit is x - d, so each child heap is shifted by d. Then add the reach's own cost |level - a|: push a twice and pop the top, adding top - a to the work. Always move the smaller heap into the larger.

## Writing The Solution

Read the input, call `branchCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:distributary-levels-must-drop-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: merging heaps without converting their lazy shifts, or always moving the child into the feeder.

**On a tree, convex functions add by melding their heaps.**
