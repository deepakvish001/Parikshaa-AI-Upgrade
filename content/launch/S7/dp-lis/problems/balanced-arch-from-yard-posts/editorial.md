## Problem

**Build the biggest balanced arch from posts in row order and report its top position.**

```text
Input           Output
7               5 3
2 4 9 7 5 3 1
```

Post 3 (height 9) has 2 posts before it (2, 4) and 4 falling posts after it. The shorter side decides: 2 and 2, so 5 posts.

## Understand The Problem

- Heights rise strictly to the top and fall strictly after it.
- Both sides hold the same number of posts.
- You print the size and the top's position.

> **Note:** The size is always odd.

## Coming Up With The Solution

### Example 1: a long climb with a short descent

Take 1, 3, 4, 8, 2, 1. With top 8 the left chain is 1, 3, 4, 8 (size 4) and the right chain is 8, 2, 1 (size 3). The arch keeps 2 posts each side: 5 posts. The left side drops one post.

**Why this example?** Adding both sides would give 6, which is not balanced.

### Brute force

Try every set of posts and check both halves. That doubles with every post.

### Optimal

For each post find the longest rising chain that ends there, scanning from the left. Do the same from the right for the falling side. If the top has sizes `a` and `b`, the arch can use `k = min(a, b)` on each side, counting the top, so it has `2k - 1` posts. A longer chain can always be cut short by dropping posts.

## Writing The Solution

Read the input, call `bestArch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:balanced-arch-from-yard-posts-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding the two sides as they are, which gives an unbalanced arch.

**When two sides must match, the shorter side sets the answer.**
