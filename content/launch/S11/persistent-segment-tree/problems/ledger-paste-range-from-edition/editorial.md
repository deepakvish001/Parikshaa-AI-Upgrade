## Problem

**Keep all editions of a ledger, allow one page change or a range paste from another edition, and report range totals.**

```text
Input       Output
5 8         39
1 2 3 4 5   23
1 0 2 10    25
1 1 4 20    33
3 2 1 5
2 0 2 2 3
3 3 1 5
2 2 0 1 2
3 4 2 4
3 2 2 4
```

Edition 3 starts from edition 0 and takes pages 2 and 3 from edition 2, so it shows 1 10 3 4 5 and totals 23.

## Understand The Problem

- An order of kind 1 or 2 makes a new edition; kind 3 does not.
- A paste keeps the page positions: page `l` of `u` lands on page `l`.
- Both `v` and `u` can be any older edition.

> **Note:** Offline tricks that walk the history with one editable array break here, because a paste needs two editions at once.

## Coming Up With The Solution

### Example 1: paste back an old page

Take pages 2 4 6 8. Edition 1 writes 9 on page 2. Edition 2 pastes pages 1 to 2 of edition 0 onto edition 1, so it reads 2 4 6 8 again. Edition 1 still reads 2 9 6 8.

**Why this example?** It shows that a paste reads one edition and writes a different new one.

### Brute force

Store only the orders and walk back through them for every page you read. With 30000 pages and 20000 orders one report can cost millions of steps.

### Optimal

Each node holds the total of its range. In a paste, walk the trees of `v` and `u` together. If the node's range is outside `l..r`, keep the node of `v`. If it is fully inside, return the node of `u` itself, since editions never change and sharing is safe. Only partly covered nodes are made new, and there are O(log n) of them.

## Writing The Solution

Read the input, call `ledgerSums`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ledger-paste-range-from-editio-run]]

The time complexity is O(n + q log n) and the extra space is O(n + q log n).

Common mistake: copying page by page, which creates up to n nodes for one order.

**Versions can share whole subtrees, not only the untouched side of a path.**
