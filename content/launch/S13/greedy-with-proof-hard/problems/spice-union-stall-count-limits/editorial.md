## Problem

**Choose which offices send a stall so that every rule holds and the total gain is as large as possible.**

```text
Input            Output
6 2              12
1 1 2 2 3
-2 5 -4 3 8 -1
2 0 2
3 1 2
```

Office 2 keeps 5 and 8 and loses 3. Office 3 must send one stall and takes the loss of 1. The free gains -2 and -4 stay at home. The total is 12.

## Understand The Problem

- A rule counts the office itself and everything below it.
- A gain can be negative, and a lower limit can force such a stall.
- Without rules, all positive gains are sent.

> **Note:** Let `f(k)` be the best gain of an area with exactly `k` stalls. The answer needs only the shape of `f`.

## Coming Up With The Solution

### Example 1: a limit above and a fixed stall below

Office 2 has the children 3 and 4, with gains 9, -3 and 1. Office 3 must send its stall, so -3 is fixed. If office 2 may send one stall in all, that place is already used. So 9 and 1 are both deleted, and the area brings -3.

**Why this example?** The limit counts fixed stalls too, not only the free ones.

### Brute force

A table of `f(k)` for every office costs about n² steps in total, 3.6 billion for 60000 offices.

### Optimal

`f` is concave: every further stall brings no more than the one before. Joining two areas joins their steps in sorted order, so `f` stays concave. An upper limit cuts the end of `f`: delete the smallest free gains. A lower limit cuts its start: the largest free gains are taken for sure and added to a fixed sum. Both cuts keep the shape, so they are final. Keep each pool in two heaps, one for each end, and mark offices that are gone. Merge the heaps of children into the parent. If `lo` is above the most or `hi` below the least possible count, there is no plan.

## Writing The Solution

Read the input, call `bestStalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-union-stall-count-limits-run]]

The time complexity is O(n log^2 n) with small-to-large heaps, O(n log n) with mergeable heaps and the extra space is O(n).

Common mistake: sending the best stalls first and repairing the lower limits later.

**If a function stays concave under every step, its cuts never have to be undone.**
