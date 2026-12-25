## Problem

**Open chests, smallest ready number first, until none can be opened.**

```text
Input       Output
5 5         4
1 1 0 2 1   3 2 1 5
3 2
2 1
1 2
1 4
3 5
```

Only chest 3 starts with need 0. Its key readies chest 2, whose key readies chest 1. Chest 1 gives chest 4 one key of the two it needs, so chest 4 stays shut. Chest 5, ready since chest 3 was opened, comes after chest 1.

## Understand The Problem

- `k_v` is the number of keys needed, not the number of keys that exist.
- A pair `u v` hands over one key when `u` is opened.
- Circles are allowed, and a circle can still open if a key comes from outside.

> **Note:** A circle does not mean failure here, so do not check for circles first.

## Coming Up With The Solution

### Example 1: a circle broken from outside

Take chests with needs 0, 1, 1 and pairs `1 2`, `2 3`, `3 2`. Chest 1 is free and gives chest 2 its one key. Chest 2 gives chest 3 its key. The key back to chest 2 is extra. The order is 1 2 3.

**Why this example?** Chests 2 and 3 form a circle, yet both open because chest 2 needs only one key.

### Brute force

Before each opening, count the keys held for every chest. With 100000 chests this is billions of steps.

### Optimal

Set `left = k`. Chests with `left = 0` go into a min-heap. Open the smallest, then for each key inside, lower `left` of that chest. Push it only when `left` becomes exactly 0. Later keys make it negative and are ignored.

## Writing The Solution

Read the input, call `openChests`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chests-that-need-some-keys-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: treating the need as the number of incoming keys, or pushing a chest again for every extra key.

**Change the starting count and the rule for release, and Kahn solves a new problem.**
