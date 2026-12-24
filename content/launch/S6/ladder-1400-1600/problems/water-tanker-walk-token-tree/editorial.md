## Problem

**Add up the tree distances between each pair of consecutively pinned tokens.**

```text
Input            Output
5                8
50 30 70 20 40
```

30 and 70 are one step each from 50. The walks 50 to 30, 30 to 70, 70 to 20 and 20 to 40 take 1, 2, 3 and 2 steps.

## Understand The Problem

- Tokens never move, so a walk between two pinned tokens has a fixed length.
- There is exactly one path between two tokens, through their common ancestor.
- With one token there is nothing to walk.

> **Note:** The tree can be a single long chain when tokens come in increasing order.

## Coming Up With The Solution

### Example 1: a chain on one side and one token on the other

Take 20, 10, 5, 30. Depths are 1, 2, 3 and 2. Walk 20 to 10 is 1. Walk 10 to 5 is 1. Walk 5 to 30 goes up 2 to 20 and down 1, so 3. The total is 5.

**Why this example?** The last walk turns at the top, the other two do not.

### Brute force

Insert each token by walking from the top, then compare the paths. In sorted order that is over a billion steps for 50000 tokens.

### Optimal

A new token hangs under its closest smaller or closest larger neighbour, whichever is deeper, so its depth is that depth plus 1. Removing tokens in reverse order from a sorted linked list gives those neighbours. For two tokens, the common ancestor is the token of smallest depth among values between them. A segment tree over sorted values gives that minimum, and the walk is `depth[x] + depth[y] - 2 * minimum`.

## Writing The Solution

Read the input, call `totalWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-tanker-walk-token-tree-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: walking through the top every time, or subtracting only the two depths.

**In a BST, sorted order plus depth already describes the tree.**
