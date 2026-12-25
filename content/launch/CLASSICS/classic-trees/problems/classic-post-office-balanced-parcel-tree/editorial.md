## Problem

**Build a height-balanced search tree from the sorted list and print its preorder.**

```text
Input            Output
5                30 20 10 50 40
10 20 30 40 50
```

With 5 numbers the middle one, 30, is the root. Two numbers are left on each side, and each pair makes a small tree of height 2.

## Understand The Problem

- Balanced means every node, not only the root.
- The preorder fixes the shape of a search tree completely.
- Several trees can be correct, for example with 2 numbers.

> **Note:** The list gives no direct jump to the middle. Walking to it again for every subtree costs extra.

## Coming Up With The Solution

### Example 1: an even count

Take 1, 2, 3, 4, 5, 6. The middle rule puts 4 at the top. The left group is 1, 2, 3, so 2 is its root with 1 and 3 below. The right group is 5, 6, so 6 is its root and 5 is its left child. The preorder is 4, 2, 1, 3, 6, 5.

**Why this example?** With an even count the two sides differ in size by one, and the tree is still balanced.

### Brute force

Copy the list to an array and pick middles, copying each half again. It does n log n copying and needs a second copy of the data.

### Optimal

Sizes decide the shape, so count the nodes first. To build a group of k numbers, give k/2 of them to the left and the rest, minus the root, to the right. Build the left group first. It uses up exactly its numbers from the list, so the pointer now stands at the root. Read it, move on, and build the right group. Each node is touched once, and the recursion is only about 17 deep for 100000 numbers. The preorder position of each node is known from the sizes, so no tree has to be stored.

## Writing The Solution

Read the input, call `balancedPreorder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-office-balanced-p-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: balancing only the root and leaving each half as a chain.

**Build in inorder when the data arrives in sorted order.**
