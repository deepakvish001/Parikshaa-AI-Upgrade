## Problem

**Keep bills in folders and report the total under any path, even after moves.**

```text
Input             Output
7                 1
S /a/may/x 30     1
S /a/may/y 12     1
S /b/z 5          42
T /a              1
M /a/may /b/may   0
T /a              47
T /b
```

The two bills under `/a/may` give `/a` a total of 42. Moving `may` to `/b` takes the 42 along, so `/b` shows 47.

## Understand The Problem

- A path is a chain of names from the root.
- Bills have no children.
- A move changes paths, not amounts.

> **Note:** Totals can reach 2·10^10, which does not fit in 32 bits.

## Coming Up With The Solution

### Example 1: one bill moving between two folders

Save 8 at `/p/q/r`: the root, p, q and r all hold 8. Make folder s by saving 1 at `/s/t`. Move `/p/q` to `/s/q`: p drops to 0, s rises to 9, the root stays 9.

**Why this example?** The root is an ancestor of both sides, so it first loses and then gains the same sum.

### Brute force

Keep all bill paths and add up those with the given prefix for every question. With 10000 bills and 10000 questions that is 100 million string checks.

### Optimal

Each node stores its kind, its children and the sum below it. A save checks the rules first, then adds `amount - old` along the path. A total reads one node. A move checks the four conditions, detaches the node, subtracts its sum from the old ancestors, attaches it and adds the sum to the new ones.

## Writing The Solution

Make one `BillFolders`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-bill-folders-totals-run]]

The time complexity is O(L) for each operation, L is the number of names in the path and the extra space is O(total path length).

Common mistake: updating only the direct parent after a move, or creating folders before knowing the save is allowed.

**Store the answer to each question in the node and update only the path that changed.**
