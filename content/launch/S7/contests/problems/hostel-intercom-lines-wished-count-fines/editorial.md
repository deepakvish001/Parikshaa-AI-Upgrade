## Problem

**Choose which corridors get a line so that line costs plus fines for wrong line counts are smallest.**

```text
Input      Output
3          13
1 1 1
10 10 10
1 2 3
2 3 4
```

In sample 1 one line for 3 rupees and one fine of 10 give 13, better than any other choice.

## Understand The Problem

- The fine is paid per line of difference, above or below the wish.
- A room cannot have more lines than corridors.
- Laying nothing is always possible.

> **Note:** A choice in one room changes the count of its neighbour, so rooms cannot be decided one by one.

## Coming Up With The Solution

### Example 1: a room with three children

A room wants 2 lines, fine 5, and has no parent. The changes of its children are -4, 1 and 6. With t = 0, 1, 2, 3 the totals above the base are 10, 1, -3, 8. The best is t = 2.

**Why this example?** It shows that a child with a small positive change can still be worth taking.

### Brute force

Try every set of corridors, 2^19999 sets at the limits.

### Optimal

Root the tree. For each room compute `f0` and `f1`, the best cost of its subtree without and with the line to its parent. Start from the sum of the children's `f0`; connecting child `c` adds `f1[c] + w - f0[c]`. For `t` connected children the `t` smallest changes are best, so sort them, take a running sum and add `fine * |t + up - want|`. Process rooms from the end of a breadth first order, so no recursion is needed.

## Writing The Solution

Read the input, call `cheapestLines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-intercom-lines-wished-c-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: connecting only children whose change is negative, or exactly `want` of them. The room's own fine moves with `t`, so every `t` must be tried.

**Many children and one count: sort their gains and try each count.**
