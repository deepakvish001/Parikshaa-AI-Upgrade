## Problem

**List the lamps around the outline of the tree, each node once.**

```text
Input   Output
7       5 3 1 2 9 8
5 2 3
3 4 5
8 0 6
1 0 0
4 7 0
9 0 0
2 0 0
```

The top is 5. The left edge has only 3, because its next node is a leaf. The leaves from left to right are 1, 2 and 9. The right edge has only 8, because below it is a leaf.

## Understand The Problem

- Node `1` is the top and `0` means no child.
- The left and right edges stop before a leaf.
- The right edge is listed from bottom to top.

> **Note:** Leaves are listed by one part only. That is why no node appears twice.

## Coming Up With The Solution

### Example 1: an edge that changes direction

Take a top with a left child A, where A has only a right child B, and B is a leaf. The left edge starts at A, then steps right to B. B is a leaf, so the edge stops. The leaves are just B. The answer is top, A, B.

**Why this example?** It shows that the edge follows the other child when its own side is missing, and that the final leaf is not listed twice.

### Brute force

One visit of the whole tree can carry two flags, "on the left edge" and "on the right edge", and put each node in one of three lists. It is correct and linear, but the flag rules are easy to get wrong.

### Optimal

Solve the four parts one by one. Walk down from the left child, choosing left first. Collect leaves with your own stack, pushing right before left. Walk down from the right child, choosing right first, keep those values aside and add them in reverse. Every step visits a node once, so the time is O(n), and no recursion is needed on a very deep tree.

## Writing The Solution

Read the input, call `treeOutline`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-pandal-lights-outline-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting a leaf be part of an edge, so it is printed twice.

**Cut the outline into parts that cannot overlap.**
