## Problem

**Add a due time to the board and report the slot where it stops, and the new board.**

```text
Input           Output
7 3             2
2 5 4 9 8 7 6   2 3 4 5 8 7 6 9
```

Due time 3 is written in slot 8. Slot 4 above it shows 9, so they swap. Slot 2 shows 5, so they swap again. Slot 1 shows 2, which is earlier, so the wagon stops in slot 2.

## Understand The Problem

- `board` is a tree stored in an array, and the earliest time is at the top.
- The new wagon moves only upwards.
- An equal time above stops the climb.

> **Note:** The rest of the board needs no change. A wagon that is pushed down gets a later place under an even earlier time.

## Coming Up With The Solution

### Example 1: a climb that stops halfway

Take the board 1, 6, 3, 8, 9 and x = 4. The new value sits in slot 6, under slot 3, which shows 3. 3 is not larger than 4, so nothing moves. With x = 2 it would pass 3 and stop under 1, in slot 3.

**Why this example?** It shows that the climb follows only one path and can stop at any height.

### Brute force

Collect the slots from n + 1 up to 1, sort their values together with x, and write them back from the top. It works because these values were already in order along the path.

### Optimal

Only the path from the new slot to slot 1 can change. Keep swapping the new value with its parent while the parent is strictly larger. The path has about log n slots, so even a full board needs under 20 swaps.

## Writing The Solution

Read the input, call `addWagon`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:urgent-wagon-climbs-yard-board-run]]

The time complexity is O(log n) for the insert, O(n) to read and print and the extra space is O(1) beyond the board.

Common mistake: using `>=`, which sends the new wagon above an equal one. Another is using `i // 2` as the parent in an array that starts at 0.

**A new item in a heap only has to fight its own ancestors.**
