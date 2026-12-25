## Problem

**Cables appear and disappear, and each message adds its size to every node of the sender's component at that moment.**

```text
Input   Output
3 6     14 12 7
1 1 2
3 1 5
1 2 3
3 3 7
2 2 1
3 1 2
```

The first message reaches domes 1 and 2, the second all three, the third only dome 1, giving 14, 12 and 7.

## Understand The Problem

- The component depends on the moment of the message.
- All events are known, so we may process them in any way that gives the same result.
- Totals are far larger than 32 bits.

> **Note:** A DSU cannot remove an edge, but it can undo the most recent union.

## Coming Up With The Solution

### Example 1: Handing a total down

Root A already has 30 when dome B is hung under it, so B notes 30. Two messages of 4 and 5 go to the group, and A now has 39. When the union is undone, B receives 39 - 30 = 9, exactly the messages of their time together.

**Why this example?** It shows why the note taken at the union is needed.

### Brute force

Searching the group for each message costs up to n per message, about 10^9 in all.

### Optimal

A cable lives from its laying to its removal, or to the end. Put each life span into O(log q) nodes of a tree over event numbers. A depth-first walk joins the cables of a node, visits the children and undoes the joins. A leaf with a message adds its size to the root of the sender. Union by size without path compression keeps find fast and makes undo easy. Undo gives the child the difference of the root's total since the join.

## Writing The Solution

Read the input, call `receivedTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dome-cables-night-picture-tota-run]]

The time complexity is O(q log q log n) and the extra space is O(n + q log q).

Common mistake: Using path compression, or forgetting cables that are never removed.

**When deletion is hard but the future is known, turn deletions into time spans and undo.**
