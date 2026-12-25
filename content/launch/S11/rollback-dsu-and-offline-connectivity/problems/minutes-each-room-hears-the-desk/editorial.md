## Problem

**For every room, add up the time during which working tubes link it to room 1.**

```text
Input     Output
4 3 10    10 6 2 1
1 2 0 6
2 3 4 9
3 4 5 7
```

The times 0, 4, 5, 6, 7, 9, 10 give six stretches. Room 4 is linked only in the stretch from 5 to 6, when all three tubes work, so its total is 1.

## Understand The Problem

- A tube covers `l` to `r`; the length is `r - l`.
- Each minute counts once, however many routes there are.
- Room 1 always gets `T`.

> **Note:** Links change only at the `l` and `r` values, so there are at most `2m + 1` stretches.

## Coming Up With The Solution

### Example 1: a root that gains before and after a child joins

Rooms 2 and 3 are one group under root 2, and the desk joins that group for 3 minutes. Before that, root 2 had 4 minutes from an earlier visit of the desk. When room 3 is attached, its base is 4. After the 3 minutes, root 2 holds 7, so room 3 takes 7 - 4 = 3.

**Why this example?** It shows why the value at the time of joining must be remembered.

### Brute force

Search from room 1 in every stretch and add the length to every room found. With 50000 stretches and groups of thousands of rooms this is hundreds of millions of steps.

### Optimal

Compress the times, and put each tube on the segment tree nodes that cover its stretches. Walk the tree with a union find using union by size and no path compression. At a leaf, add the stretch length to the root of room 1 only. The other members of the group are not touched. When a root is hung under another, store the parent's total as the child's base. On undo, the child adds `parent total - base` to its own total: exactly what was earned while they were together. After the walk every room is a root again and its total is the answer.

## Writing The Solution

Read the input, call `deskMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:minutes-each-room-hears-the-de-run]]

The time complexity is O(m log m log n + n) and the extra space is O(n + m log m).

Common mistake: adding the whole parent total on undo, which also counts minutes from before they were joined.

**To give a whole group something in an undoable union find, give it to the root and settle up on detach.**
