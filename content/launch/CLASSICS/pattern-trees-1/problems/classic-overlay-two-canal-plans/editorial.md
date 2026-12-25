## Problem

**Lay one binary tree over the other and return the merged tree.**

```text
Input   Output
4       5
5 2 3   6 2 3
3 0 0   7 4 0
2 0 4   8 0 5
9 0 0   7 0 0
4       9 0 0
1 2 3
4 4 0
6 0 0
7 0 0
```

The roots, the two left children and the two right children share places, so their numbers are added. The other two nodes have no partner and stay as they are.

## Understand The Problem

- A place is a route from the root, such as left then right.
- Node `0` means that there is no node at that place.
- A node with number 0 is a real node.

> **Note:** You do not need to build new nodes. Changing the first tree is enough.

## Coming Up With The Solution

### Example 1: one lonely branch

Take a first tree with only a root 10, and a second tree with a root 1 and a right child 2 that has its own right child 3. The roots give 11. The first tree has no right child, so the whole branch 2, 3 is hung there. We never visit node 3.

**Why this example?** It shows that a branch which only one tree has costs one step, however big it is.

### Brute force

Write every node as its route of L and R letters, add equal routes and rebuild. Routes in a deep tree are very long, so this can take hundreds of millions of letters.

### Optimal

Keep a stack of pairs that share a place. Pop a pair and add the second number into the first node. For the left side: if the first node has no left child, give it the second node's left child, which may be 0. Otherwise, if the second also has one, push the pair. Do the same on the right. If one root is empty, return the other root at once.

## Writing The Solution

Read the input, call `mergeTrees`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-overlay-two-canal-plan-run]]

The time complexity is O(min(n, m)) for the merge, O(n + m) with reading and printing and the extra space is O(min(n, m)).

Common mistake: using recursion on a tree that is one line of 20000 nodes, or thinking that a number 0 means an empty place.

**Walk two trees as pairs, and hang a missing branch whole.**
