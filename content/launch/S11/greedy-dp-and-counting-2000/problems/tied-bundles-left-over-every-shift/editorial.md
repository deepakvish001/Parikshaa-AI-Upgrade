## Problem

**Add the final pile size over every block of bundles.**

```text
Input       Output
5           22
1 1 2 1 1
```

From the first bundle, the first three bundles tie into one bundle of level 3, so their sizes are 1, 1 and 1.

## Understand The Problem

- Only the two top bundles can be tied, so the order of bundles matters.
- One new bundle can start a whole chain of ties.
- Each shift begins with an empty pile.

> **Note:** There are about 5 billion shifts, so their piles cannot be built one by one.

## Coming Up With The Solution

### Example 1: a chain that waits for one bundle

Take `3 1 1 2`, starting at the first bundle. The sizes are 1, then 2, then 2 (the two ones tie into a 2). The last bundle meets that 2: `3 2 2` becomes `3 3` and then `4`, size 1.

**Why this example?** It shows that the bottom bundle changes only when the block after it becomes a single bundle of the same level.

### Brute force

Push bundles on a real pile from every start. That is about `n^2/2` steps.

### Optimal

Fix the start `x`. Its bottom bundle has level `v` and was made by the block up to `m`. The later bundles build their own pile on top, as if the shift started at `m + 1`. They touch the bottom only when they become one bundle of level `v`, at some point `e`. So the end at level `v + 1` is `e`. The sizes of the shifts ending from `m` to `e - 1` are 1 for the bottom plus the sizes for start `m + 1`, whose sum is already stored for level `v`. If that start never reaches level `v`, add 1 for each remaining end plus its whole total. No level can pass `30 + 16`, so each start needs fewer than 50 steps.

## Writing The Solution

Read the input, call `totalLeft`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tied-bundles-left-over-every-s-run]]

The time complexity is O(n · L), L is the largest level, below 47 and the extra space is O(n · L).

Common mistake: forgetting the pile above when the bottom bundle can no longer grow.

**A block's pile is its bottom block plus an independent pile, so jump from block to block.**
