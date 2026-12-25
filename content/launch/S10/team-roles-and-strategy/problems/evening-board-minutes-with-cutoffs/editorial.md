## Problem

**Order the lots so all meet their cut-offs and the sum of finishing minutes is smallest.**

```text
Input        Output
4            23
3 2 1 4
3 10 11 12
```

Lot 1 needs minute 3 exactly, so it is first; after it the shorter lots go earlier.

## Understand The Problem

- The total counts every lot's end.
- All lots must be weighed.
- Cut-offs can force a long lot early.

> **Note:** The last lot's end is the sum of all minutes, whatever order is chosen.

## Coming Up With The Solution

### Example 1: a lot forced to the front

Take lots of 4, 1 and 2 minutes with cut-offs 4, 9 and 9. The last lot ends at 7, so only the 1 and 2 minute lots may be last; take 2. At minute 5 only the 1 minute lot may end. At minute 4 comes the long lot. The total is 4 + 5 + 7 = 16.

**Why this example?** Shortest first would be 1, 2, 4 and the long lot would miss minute 4.

### Brute force

A DP over sets of lots needs 2^n states, far too many.

### Optimal

Fill the order from the back. The clock starts at the sum of all minutes. The lot that ends now must have a cut-off at least this late. Among those, choose the longest: swapping it with a shorter one that also fits there only makes earlier ends smaller. Remove it, move the clock back and repeat. Sort by cut-off from late to early and push newly allowed lots into a max-heap. If the heap is empty, no order exists.

## Writing The Solution

Read the input, call `leastBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:evening-board-minutes-with-cut-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: going forward with the shortest lot and fixing problems when a cut-off is close. The forward choice cannot see how many lots later must fit.

**When the end of the line is known, fill it from the end.**
