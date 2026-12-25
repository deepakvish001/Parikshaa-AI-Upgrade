## Problem

**For every room, pick how many whole levels below it to open for the largest total, preferring fewer levels.**

```text
Input             Output
6                 11 3
1 1 2 2 3         7 2
-2 3 -4 5 -1 10   6 2
                  5 1
                  -1 1
                  10 1
```

Room 1 has level totals -2, -1 and 14, so its running totals are -2, -3 and 11. The best is 11 with three levels.

## Understand The Problem

- Level `j` of room `v` is all rooms `j` steps below it.
- With `k` levels you take levels 0 to `k - 1`.
- A bad level may be worth passing if something good lies below.

> **Note:** The answer is a best prefix of the list of level totals, and the list of a parent is built from the lists of its children.

## Coming Up With The Solution

### Example 1: two branches of different length

Let a room of value 1 have a long branch with level totals -3, 8 and a short child of value 2. The merged list is 1, -1, 8. From the deep end the best sums are 8, then 7, then 8. So the total is 8 with three levels.

**Why this example?** Only the first two entries changed after the short child was added. The deepest one stayed as it was.

### Brute force

Go down level by level from every room. In a line of 45000 rooms this is about 10^9 steps.

### Optimal

Keep for each room an array of level totals, shared with its tallest child. Adding a shorter child costs only its height, and over the whole tree these costs total at most `n`. Also keep, for each level, the best sum that starts there and goes down: the level total plus the next best if that is positive. A change near the top cannot alter the values deeper down, so recompute only the levels the short children touched and then add the room's own level.

## Writing The Solution

Read the input, call `openLevels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:how-many-shelving-levels-to-op-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: stopping at the first level that lowers the total, or recomputing only as far as the last child added.

**Store the best from the deep end, and a change near the top stays cheap.**
