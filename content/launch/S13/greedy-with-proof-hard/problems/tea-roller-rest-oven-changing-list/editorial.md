## Problem

**After every change of the list, find the earliest minute at which the oven can finish the whole list.**

```text
Input       Output
3 5         9
2 1 6       12
6 1 3       16
4 2 4       14
1 2 3 1 1   16
```

Batch 1 alone needs 9 minutes. The later answers use the order 1, 3, 2 of the batches on the list.

## Understand The Problem

- Both machines use the same order.
- Resting batches do not block each other.
- An empty list gives 0.

> **Note:** For a fixed order, the finishing minute is the largest value of "roller time up to batch k, plus its rest, plus oven time from batch k on", over all k.

## Coming Up With The Solution

### Example 1: the rest decides the order

Take two batches: (2, 9, 3) and (3, 0, 4). Batch 2 first: the roller ends at 3 and 5, the oven dries batch 2 until 7, but batch 1 rests until 14 and ends at 17. Batch 1 first: it ends at 2 + 9 + 3 = 14, and batch 2 ends at 18. So batch 2 goes first, although its roller time is longer.

**Why this example?** Sorting by roller time alone gives 18 here.

### Brute force

Trying every order is hopeless. Even with the right order, a walk over the list after each change is up to 30000 · 50000 steps.

### Optimal

Swap two neighbours `x` and `y`. Only two values change, and `x` may go first when `min(a_x + r_x, b_y + r_y) ≤ min(a_y + r_y, b_x + r_x)`. This holds in one fixed order: batches with `a ≤ b` by growing `a + r`, then the others by falling `b + r`. The order does not depend on the list. So sort once and build a segment tree over it. A block keeps its roller sum, oven sum and finishing minute, and two blocks join with `max(left finish + right oven, left roller + right finish)`. A change updates one leaf and its ancestors.

## Writing The Solution

Read the input, call `ovenTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-roller-rest-oven-changing-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: leaving the rest out of the sorting keys.

**When an exchange proof gives one order for every subset, the order can be the index of a data structure.**
