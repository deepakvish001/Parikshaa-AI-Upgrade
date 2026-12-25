## Problem

**Return all the keys of two search trees in one rising list.**

```text
Input   Output
3       2 3 5 7 8
5 2 8
2
7 3
```

The first stack holds 5 and 2, the second holds 7 and 3, smallest on top. The tops 2 and 3 are compared, 2 is taken, then 3 against 5, and so on, which gives 2 3 5 7 8.

## Understand The Problem

- Node 1 is the root, 0 means no child, and index 0 of the arrays is unused.
- A score in both trees is printed twice.
- One tree may have no node at all.

> **Note:** The program builds the trees from the pre-order keys, so you only write the walk.

## Coming Up With The Solution

### Example 1: a tree whose right child has a left child

Take the first tree 4 with right child 9 and 6 below 9 on the left, and the second tree with only 5. The stacks start as 4 and 5. Take 4, then push 9 and 6, with 6 on top. Now 5 is smaller than 6, so take 5, then 6, then 9.

**Why this example?** It shows that after popping a node you must go down the whole left path of its right child.

### Brute force

Collect every key of both trees into one list and sort it. It is correct and short, but it uses O(n + m) extra memory and ignores the order the trees already have.

### Optimal

The smallest key of a search tree is at the end of its left path. Keep that path on a stack, so the top is the next key of the tree. Compare the two tops, pop the smaller one and write it. The next key of that tree is the smallest in the right subtree of the popped node, so push that node's left path. Each node is pushed once and popped once, so the time is O(n + m), and a stack never holds more than one path.

## Writing The Solution

Read the input, call `mergedScores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-two-score-trees-one-li-run]]

The time complexity is O(n + m) and the extra space is O(h1 + h2).

Common mistake: pushing only the right child after a pop. Smaller keys below it on the left are then written too late.

**A stack with the left path turns a search tree into a sorted stream, and two streams merge easily.**
