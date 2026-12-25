## Problem

**Keep a meter for each cave. A leak adds to all caves joined with its cave at that moment.**

```text
Input   Output
4 9     7
1 1 2   9
3 1 5   0
1 2 3
2 1
3 3 2
4 2
3 1 4
4 1
4 4
```

Cave 2 gets 5 over tunnel 1 and later 2 over tunnel 2, so its meter shows 7. Cave 3 was joined after the first leak and has only 2.

## Understand The Problem

- Only the tunnels open at the moment of the leak count.
- Closing a tunnel takes no gas away.
- Meters reach 5 · 10^13, so use 64-bit numbers.

> **Note:** All events are known at the start. We may plan the joins.

## Coming Up With The Solution

### Example 1: a join and its undo

Cave 1 has 10 gas and is a root. Cave 2 has 3. We hang 2 under 1 and set the tag of 2 to 3 - 10 = -7, so its meter is still -7 + 10 = 3. A leak of 4 changes the root's tag to 14: the meters are 14 and 7. In the undo the tag of 2 becomes -7 + 14 = 7.

**Why this example?** The new gas reached both caves, and the old gas of cave 1 did not reach cave 2.

### Brute force

Walk through all joined caves at each leak. That is about `q · n`, up to 10^9 steps.

### Optimal

Look only at leaks and readings; they form the time line. A tunnel is open on one stretch of it. Cut this stretch into `O(log q)` blocks of a binary tree. Visit the tree in time order: when you enter a block, join its tunnels, and when you leave it, undo these joins, the last one first. The DSU uses union by size and no path compression. A leak changes only the root's tag. A reading adds the tags up to the root.

## Writing The Solution

Read the input, call `gasReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gas-through-changing-tunnels-run]]

The time complexity is O(n + q log q log n) and the extra space is O(n + q log q).

Common mistake: hanging a group without subtracting the root's tag. Then the new caves get old gas.

**Undo is easy when it is last in, first out, and a time tree gives exactly this order.**
