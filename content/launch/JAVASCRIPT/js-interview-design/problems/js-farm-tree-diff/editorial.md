## Problem

**Which patches, in which order, turn the old screen tree into the new one?**

```text
Input               Output
3 4                 3
0 farm - a          MOVE /rice 1
1 field rice wet    TEXT /rice ripe
1 field corn dry    INSERT /#0 2
0 farm - a
1 field corn dry
1 field rice ripe
1 shed - a
```

The names at the root are `rice` and `corn` before, and `corn`, `rice`, `#0` after. Nothing is removed. `corn` has old index 1, `rice` has old index 0 and so moves, then its text changes, and `#0` is inserted at index 2.

## Understand The Problem

- A name belongs to one parent only; the same key under another node is another child.
- Unkeyed children are numbered among themselves, so a new keyed sibling does not rename them.
- A `MOVE` is about order, not about the index alone.

> **Note:** after `REPLACE` nothing inside is compared, because the whole part is drawn again.

## Coming Up With The Solution

### Example 1: a new row of trees

Old children `x`, `y`, `z`; new children `w`, `x`, `z`, `y`. `w` is new: insert at 0. `x` has old index 0, so `last` is 0. `z` has old index 2, so `last` is 2. `y` has old index 1, smaller than 2, so it moves to index 3. `x` and `z` are not moved although their indexes changed or could.

**Why this example?** one insert at the front must not turn into three moves.

### Brute force

For each new child search all old children for the name. A node may have about 1500 children, so that is over two million checks for one node.

### Optimal

Write a function that names the children, then a recursive visit of two nodes that are the same. Check the tag, then the value. Put the old names into a `Map` and the new names into a `Set`, report removals, then walk the new children with `last`. Each node is handled once.

## Writing The Solution

Read the input, call `diff`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: numbering an unkeyed child by its index among all children, so one new keyed sibling makes it look removed and inserted.

**Match by name first, then ask only whether the order still holds.**
