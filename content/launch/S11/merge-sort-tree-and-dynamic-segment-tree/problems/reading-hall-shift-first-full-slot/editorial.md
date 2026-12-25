## Problem

**For every shift starting at slot l, find the first slot where its own counter reaches c.**

```text
Input           Output
6 5             3
3 -1 4 -2 5 1   -1
2 1 6           5
2 4 5           3
1 4 2
2 4 5
2 1 6
```

The first shift counts 3, 2, 6 and stops at slot 3. The second starts at slot 4 and sees -2, 3, 4, so the answer is -1. Once slot 4 holds 2, the same shift sees 2, 7 and stops at slot 5.

## Understand The Problem

- The counter belongs to one shift and starts at 0 in slot `l`.
- Only the first slot where it reaches `c` matters, even if it falls again later.
- Events of type 1 change the register and print nothing.

> **Note:** The counter can go down, so the sums of `l..r` are not in increasing order.

## Coming Up With The Solution

### Example 1: a block that rises in the middle

A block holds 4, -1, 5, -9. Its total is -1. Its beginnings have totals 4, 3, 8, -1, so its best is 8. A shift that arrives with count 2 and needs 11 skips the block, because 2 + 8 is only 10, and leaves with count 1. A shift that needs 10 must go inside.

**Why this example?** The total alone would hide the peak of 8 in the middle of the block.

### Brute force

Add the slots one by one for every shift. With 30000 shifts over 30000 slots this is about 900 million steps.

### Optimal

The counter reaches c inside a block exactly when the count before the block plus the best prefix of the block is at least c. A segment tree stores total and best for each node; best of a parent is the larger of the left best and the left total plus the right best. Take the O(log n) blocks that cover l to n from left to right. Skip a block that cannot reach c and add its total. At the first block that can, go down: take the left child if it can reach c, else add its total and take the right child.

## Writing The Solution

Read the input, call `firstFullSlot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reading-hall-shift-first-full-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: searching for the end with binary search on the range sum, which assumes the sum only grows.

**To find the first crossing, store the highest point of every block, not just where it ends.**
