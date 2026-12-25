## Problem

**Subtract from blocks, remove the leaves that die, move blocks, add leaves and report sums.**

```text
Input       Output
5 9         1
5 2 8 3 6   14
1 1 5 2     1
4 1 4       12
2 3 4 0     10
1 1 2 1     0
4 1 9       2
3 1 7
4 2 3
1 6 9 5
1 1 5 3
```

The first damp shows a leaf reaching exactly 0, which already counts as crumbled.

## Understand The Problem

- Places always refer to the current, shorter or longer, line.
- Numbers past the end are cut down to what exists.
- Only damage can make a leaf crumble.

> **Note:** A sum can reach 6 · 10^10, so use 64-bit.

## Coming Up With The Solution

### Example 1: who dies

Take 4 1 6 2 and let damp of 2 reach places 2 to 4. The strengths become 4, -1, 4, 0. The second and fourth leaves crumble, leaving 4 4 with total 8.

**Why this example?** It has one leaf below 0 and one at exactly 0, separated by a survivor.

### Brute force

Rebuild a list at each event. With 60000 leaves and 30000 events that is about 10^9 steps.

### Optimal

Keep the line in an implicit treap. Each node stores a pending loss for its subtree, the smallest strength and the sum. Damage is two splits and one mark. Then search the marked piece: if a subtree's smallest strength is positive, leave it. Otherwise push the mark, treat both children, and if the node itself is dead, return the merge of the children. Each leaf is deleted at most once, so all deletions together cost O((n + q) log n).

## Writing The Solution

Read the input, call `dampDamage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:damp-weakens-and-crumbles-leav-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: stopping at a living node, although a dead leaf may sit below it.

**If each element can be removed only once, pay for removals one by one and find them by a subtree minimum.**
