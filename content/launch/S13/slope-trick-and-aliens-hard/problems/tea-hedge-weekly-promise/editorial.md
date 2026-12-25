## Problem

**For every week, fix one bush at its promised height, shape the hedge as cheaply as possible, and add up the costs.**

```text
Input   Output
3 2     10
3 1 6
2 4 5
```

The three weeks cost 4, 3 and 3, so the total is 10.

## Understand The Problem

- Neighbours may rise by 0 to `step` cm.
- Every week starts from the old hedge, so weeks do not depend on each other.
- Heights below 0 would never be cheaper, so that rule changes nothing.

> **Note:** A fixed bush cuts the hedge into two parts that no longer influence each other.

## Coming Up With The Solution

### Example 1: one part before the promise

Heights 4 and 6 stand before the promised bush, and `step` is 1. The cheapest pair is 4 and 5, or 5 and 6, with cost 1. Then the next bush may be 5, 6 or 7 for free. A promise of 9 forces at least 8 and 7, which costs 2 + 3 = 5.

**Why this example?** The lowest cost is 1, but the promise costs 4 more. This extra part comes from two bend points at 7, each 2 away from 9.

### Brute force

Shape the hedge again for every week. With 70000 weeks and 70000 bushes this is 5 billion steps, even with a perfect heap.

### Optimal

The cost before bush `i` is a convex function: its lowest value plus the distances to bend points on the wrong side of the promise. Run the two heaps over the hedge once and log what enters and leaves. Store right points without the lazy shift, so each keeps one fixed place. Now sort all places and replay the log on Fenwick trees with counts and sums. The part after `i` is the same task on the reversed and negated hedge.

## Writing The Solution

Read the input, call `totalTrim`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-hedge-weekly-promise-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding only the lowest costs of both parts. That is right only when the promise lies between the two heaps.

**The two heaps know the whole function, not only its lowest point.**
