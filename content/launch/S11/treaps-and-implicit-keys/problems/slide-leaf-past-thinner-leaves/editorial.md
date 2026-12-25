## Problem

**Slide leaves past thinner leaves while the line is also reversed and grows.**

```text
Input         Output
6 6           3
5 2 3 5 1 4   1
1 1           2
1 1           1
2 1 6         2
1 1
1 1
4 6
```

The first slide stops before an equally thick leaf, which shows the tie rule.

## Understand The Problem

- A slide moves one leaf only; the leaves it passes move one place forward.
- Equal thickness stops it.
- Places refer to the current line.

> **Note:** The new place is the old place plus the number of leaves passed.

## Coming Up With The Solution

### Example 1: one slide by hand

Take 6 2 4 7 1 and slide place 1. Behind it are 2, 4, 7, 1. The first one at least 6 is 7, so it passes 2 leaves. The line becomes 2 4 6 7 1 and the new place is 3.

**Why this example?** It passes several leaves and stops at a thicker one in the middle of the line.

### Brute force

Swap the leaf forward one step at a time, and reverse by swapping ends. Both can walk the whole line, about 10^9 steps.

### Optimal

Keep the line in a treap ordered by place, and store the largest thickness of each subtree. Split off the chosen leaf. In the back part, one walk down finds how many leading leaves are thinner: if the left subtree's maximum reaches h go left; else if the node does, stop; else count the left subtree and the node and go right. Split there and merge the leaf in. Apply pending reversals before looking at children.

## Writing The Solution

Read the input, call `slideLeaves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:slide-leaf-past-thinner-leaves-run]]

The time complexity is O(n + q log n) and the extra space is O(n + q).

Common mistake: walking down without pushing the reversal flag, so left and right are stale.

**A maximum in each subtree turns "the first big enough element" into one walk down.**
