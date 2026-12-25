## Problem

**Read the numbers of a search tree in increasing order, one call at a time, with little memory.**

```text
Input         Output
4 6           1
20 2 3        10
10 0 4        15
30 0 0        1
15 0 0        20
h n n h n n   30
```

The smallest number is 10, then its right child 15, then the root 20, then 30.

## Understand The Problem

- `n` asks for the next number and `h` asks whether one is left.
- The tree is given by the children of each node, and node 1 is the root.
- Once all numbers are read, `n` gives -1.

> **Note:** The memory limit of the idea is the height of the tree, not its size, so a full list of numbers is not the answer an interviewer wants.

## Coming Up With The Solution

### Example 1: a root 8 with children 3 and 11, where 11 has a left child 9

At the start the stack holds 8 and 3. The first read gives 3. The second gives 8, and then we push 11 and 9 from the right side. The next reads give 9 and then 11.

**Why this example?** The right child of the root has its own left child, which must come out before it.

### Brute force

Collect every number, sort, and walk a pointer. It is simple and fast, but keeps all `n` numbers, while the tree may be far shallower than that.

### Optimal

In-order traversal visits left, node, right. A recursion can not be paused, but its stack can be kept by hand. Push the root and keep going left. The top is the smallest unread node. After popping it, the next ones are in its right subtree, so push that subtree's left path. Every node goes on and off once, so all reads together cost `O(n)`, and the stack never holds more than one path.

## Writing The Solution

Make one `BookCursor`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-search-tree-one-at-a-t-run]]

The time complexity is O(n + q) and the extra space is O(height).

Common mistake: pushing only the right child and forgetting to go left from it.

**Pause a recursion by owning its stack.**
