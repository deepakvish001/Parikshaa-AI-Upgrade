## Problem

**Follow the best pruned tree while the price of a leaf rises, and report where it changes.**

```text
Input          Output
1              4
7 4            0.000000 4
1 2 100        8.000000 3
3 4 40         12.000000 2
5 6 30         30.000000 1
-1 -1 10       4 3 3 1
-1 -1 18
-1 -1 12
-1 -1 10
0 8 11.99 30
```

Node 2 costs 30 and its leaves 22, so it gives way at 8. Node 1 costs 40 against 28 and gives way at 12. The root then costs 100 against 70: 30.

## Understand The Problem

- A price of 0 is not always the full tree: questions that save nothing go at once.
- Branches with the same price go together and make one entry.
- At a price of change the smaller tree is already kept.

> **Note:** The kept trees are nested: a branch that is gone never comes back at a higher price. That is why one walk upwards is enough.

## Coming Up With The Solution

### Example 1: a branch of three leaves

A node costs 50. Under it is a leaf of 11 and a node of 20 with leaves 4 and 7. The inner node balances at 20 − 11 = 9. The top one at (50 − 22) / 2 = 14. The inner one goes at 9. Now the top one has the leaves 11 and 20: 50 − 31 = 19. So the prices are 0, 9 and 19.

**Why this example?** The top node's price moves from 14 to 19 after the first cut, so the old number would be wrong.

### Brute force

For every number of leaves find the cheapest pruned tree, joining the tables of the two children, and compare all sizes. With 2,000 leaves this means millions of table steps in slow Python.

### Optimal

Going up from the leaves, note for each node the cost and the number of leaves under it. The balance price is the rise of the error for each leaf saved. Prune the smallest; then only the nodes on the way to the root change. Repeat until the root is a leaf. For the asked prices use `np.searchsorted` with `side="right"`.

## Writing The Solution

Read the input, call `prune_by_price`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(nodes^2) in simple array steps, plus O(q log nodes) and the extra space is O(nodes).

Common mistake: Dividing by the number of leaves. The pruned node is itself a leaf afterwards, so one leaf less is saved.

**Ask each branch what it earns per leaf, and let the weakest go first.**
