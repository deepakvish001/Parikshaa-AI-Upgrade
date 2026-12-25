## Problem

**Find two different crates whose weights add to k, with the lightest possible first crate.**

```text
Input    Output
6 18     6 12
8 2 3
4 4 5
12 0 6
2 0 0
6 0 0
15 0 0
```

In order the weights are 2, 4, 6, 8, 12, 15. The sums are 2 + 15 = 17, too small, then 4 + 15 = 19, too large, then 4 + 12 = 16, and at last 6 + 12 = 18.

## Understand The Problem

- One crate cannot be counted twice, even if k is double its weight.
- The answer is printed lighter first, and `0 0` means no pair.
- The tree can be one long line, so avoid deep recursion.

> **Note:** The first pair met from the outside is the one with the lightest crate, which settles the tie rule without extra work.

## Coming Up With The Solution

### Example 1: moving both sides

Weights in order are 1, 3, 5, 9, 11 and k is 14. 1 + 11 = 12 is too small, so drop 1. 3 + 11 = 14 is the answer. If k were 12, then 1 + 11 gives 12 at once. If k were 8, you would drop 11, then 9, and reach 3 + 5.

**Why this example?** It shows that each step throws away exactly one weight that can never be part of a pair.

### Brute force

List all weights and try every pair. With 30000 crates that is about 450 million pairs.

### Optimal

In a sorted list, hold the smallest and the largest. If their sum is too small, the smallest has no partner, so drop it. If it is too large, drop the largest. The tree already gives sorted order. A stack that keeps the path to the next smallest node acts as an iterator, and a mirror stack gives the next largest. Stop when both stand on the same node. Each node is pushed and popped at most once in each stack, and the stacks hold only one path, so memory is O(h) with no extra array.

## Writing The Solution

Read the input, call `twoCrates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-farm-two-crates-target-run]]

The time complexity is O(n) and the extra space is O(h), h is the height of the tree.

Common mistake: allowing both iterators to meet on one node, which uses that crate twice.

**A search tree can be walked from both ends like a sorted array.**
