## Problem

**Find the first place of the `k`-th different pattern of length `L`.**

```text
Input   Output
5 5     1
cabca   2
1 3     1
2 1     3
2 3     -1
3 2
2 4
```

Drawer 2 of `cabca` has `ab`, `bc`, `ca`. Card 3 is `ca`, and its leftmost place starts at bead 1. There is no card 4, so that answer is -1.

## Understand The Problem

- Repeats share one card, so a drawer can have far fewer than `n - L + 1` cards.
- The answer is a place, not the pattern: patterns can be very long.
- Suffixes shorter than `L` have no card in drawer `L`.

> **Note:** The requests can be sorted by `L`, because nothing changes between them.

## Coming Up With The Solution

### Example 1: a strand with one odd bead

Take `zzyz`. At depth 1 the tree has the edges `y` and `z`. Go to depth 2. Node `z` ends at depth 1, so it leaves and its children `zy` and `zz` come in. The edge of `yz` goes on. The drawer is now `yz`, `zy`, `zz`.

**Why this example?** One node is replaced by its children while the others stay as they are.

### Brute force

Collect and sort all windows of length `L` for each request. For long windows that copies billions of letters.

### Optimal

In the suffix tree, each different pattern of length `L` cuts exactly one edge at depth `L`. Number the nodes in preorder, children by letter: the cut edges are then in alphabetical order. Sweep `L` upwards. When a node's depth is passed, remove it and insert its children. Every node goes in and out once. A Fenwick tree over the preorder gives the `k`-th node, and the smallest start in its subtree is the answer.

## Writing The Solution

Read the input, call `findCards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pattern-drawer-first-place-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: leaving a leaf in the tree after its suffix has ended. It then counts as a card in every longer drawer.

**Sweep the length and let the tree order do the sorting.**
