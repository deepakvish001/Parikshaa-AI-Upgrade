## Problem

**For each filing order, find the first empty box at or after p in the chosen edition.**

```text
Input   Output
5 6     2
1 0 2   3
1 1 2   2
1 0 2   1
2 2 2   4
1 4 1
1 2 2
```

Orders 1 and 3 both start from edition 0 and both get box 2, because editions do not disturb each other.

## Understand The Problem

- Order `i` always creates edition `i`, also when nothing changes.
- `v` can be any older edition, so the history is a tree.
- `n` is huge, but only boxes touched by some order can ever be full.

> **Note:** An array that you edit and undo in order does not help, because the next order may jump to any edition.

## Coming Up With The Solution

### Example 1: two branches

Take 4 boxes. Order 1 files at p = 3 on edition 0 and gets box 3. Order 2 files at p = 3 on edition 1 and gets box 4. Order 3 files at p = 3 on edition 1 again and also gets box 4.

**Why this example?** Orders 2 and 3 show that a change in one branch is not seen in the other.

### Brute force

Replay the history of edition v to get its full boxes, then try p, p+1 and onwards. With 40000 orders in a row this is about 800 million steps.

### Optimal

A node of a segment tree stores how many boxes under it are full. A node that was never made has 0. A change copies only the nodes on one path, about 30, and the other children are shared. To search, walk towards `p` and remember the deepest right child with free room. If box `p` is full, descend that child, going left whenever the left half is not full.

## Writing The Solution

Read the input, call `freeBoxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:archive-first-empty-record-box-run]]

The time complexity is O(q log n) and the extra space is O(q log n).

Common mistake: keeping one tree and changing it in place, so an old edition is lost.

**A version is only a root; a change is only one new path.**
