## Problem

**Keep a board of `k` children, chosen fairly from all who have come so far, while the groups arrive one by one.**

```text
Input          Output
2              0.666667 3 8
2 2            0.400000 3 4
3              1.000000 6
5 8 3          1.000000 6
0.5 0.5 0.25
2
9 4
0.5 0.25
3 2
1
6
0.75
0
```

Child 3 lands on slot 0 and roll 5 leaves. Child 4 lands on 2, which is no slot. Child 5 lands on slot 1 and roll 8 leaves.

## Understand The Problem

- The count `s` runs through all groups and is never reset.
- The new child is counted before the product is taken.
- An empty group changes nothing, but a line is still printed.

> **Note:** Why is it fair? The new child gets in with chance k/s. A child already on the board had the chance k/(s-1) and loses its slot with chance 1/s, so k/(s-1) · (s-1)/s = k/s is left. All are equal again.

## Coming Up With The Solution

### Example 1: one cap

`k` = 1, rolls 21, 22, 23 with `u` = 0, 0.25, 0.5. Roll 21 fills slot 0. For roll 22, 0.25 · 2 = 0.5, so j = 0 and 22 replaces it. For roll 23, 0.5 · 3 = 1.5, so j = 1 and nothing changes. The board holds 22 and the chance is 1/3.

**Why this example?** One child gets in and one is passed over.

### Brute force

Store all children, and after each group find the last one who landed in each slot. The memory grows with the queue, and 400 groups of 100 children mean many passes over the same list.

### Optimal

Whoever leaves the board never comes back, so only the board and the count matter. Each child costs one product and at most one replacement. The memory stays at `k` slots however long the queue is.

## Writing The Solution

Make one `CapDraw`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total + g · k) and the extra space is O(k).

Common mistake: Starting the count again with each group. The board then favours the last groups strongly.

**Remember `k` children and one count; the rest of the queue can be forgotten.**
