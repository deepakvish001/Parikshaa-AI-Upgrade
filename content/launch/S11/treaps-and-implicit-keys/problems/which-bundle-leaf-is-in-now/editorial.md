## Problem

**Keep bundles under untying and tying, and report where numbered leaves are.**

```text
Input     Output
6 11      2
1 4       4
3 5       3
2 2 5 0   6
3 1       3
4 4 2     2
1 6       3
2 4 6 1
3 4
4 6 5
3 1
4 1 4
```

The turned bundle goes under the other one, so its old top leaf becomes the very bottom.

## Understand The Problem

- Commands name leaves, so each leaf must be findable directly.
- Untying cuts above the leaf; the leaf goes with the lower part.
- Tying puts the first bundle below the second.

> **Note:** With `x` and `y` in one bundle, kind `2` does nothing, turn included.

## Coming Up With The Solution

### Example 1: climbing for a place

Take a bundle 7 2 9 4 as a tree with 9 at the root, 2 as its left child, 7 as the left child of 2, and 4 as the right child of 9. For leaf 4: its left subtree is empty, so start at 1. It is a right child of 9, whose left subtree holds 2 leaves, so add 2 + 1. The place is 4.

**Why this example?** The climb adds something exactly when we come up from a right child.

### Brute force

Search the lists for the leaf and copy parts around. Each command can cost 60000 steps, about 10^9 in all.

### Optimal

Each leaf is a permanent treap node, and each bundle is one treap. Keep parent links, updated whenever a node's children are set, and clear the parent of every new root. For a leaf, walk to the root and remember the path. Push reversal marks from the root down, because an unpushed mark above means left and right are stale. Then climb again: start with the size of the left subtree plus one, and each time you come from a right child add the parent's left size plus one. Untying is a split at that place; tying is a mark and a merge.

## Writing The Solution

Read the input, call `bundlePlaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-bundle-leaf-is-in-now-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: climbing before pushing the marks on the path.

**Parent links let a treap answer "where is this element" as well as "what is at this place".**
