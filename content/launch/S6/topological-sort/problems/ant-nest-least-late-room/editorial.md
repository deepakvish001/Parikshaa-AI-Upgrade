## Problem

**Order the rooms for one team so that the latest room is as little late as possible.**

```text
Input       Output
4 1         2
2 2 3 1
10 2 6 20
1 2
```

The total time is 8. Rooms 1, 2, 3, 4 end at hours 2, 4, 7 and 8. Room 2 is 2 hours late and room 3 only 1, so the worst is 2.

## Understand The Problem

- Only one room is dug at a time, so the last one always ends at the sum of all times.
- A room with a rule `u v` cannot have `v` before `u`.
- Only the largest lateness is counted, not their sum.

> **Note:** Choosing the earliest deadline from the front can fail, because an urgent room may be locked behind a relaxed one.

## Coming Up With The Solution

### Example 1: an urgent room behind a relaxed one

Take room 1 (1 hour, due 100), room 2 (1 hour, due 1) with rule `1 2`, and room 3 (5 hours, due 6). From the front, room 3 looks urgent and goes first, making room 2 late by 6. Digging 1, 2, 3 gives lateness 1.

**Why this example?** Room 1 has a late deadline but must be done early because room 2 is waiting behind it.

### Brute force

Try all allowed orders with a table over sets of rooms. It works only up to about 20 rooms.

### Optimal

Some room must end at the total time. It can be any room that no other room waits for, and the one with the largest deadline is the best choice: swapping it to the end never makes the worst lateness bigger. Place it, subtract its time, free the rooms before it, and repeat with a max-heap. If not all rooms get placed, there is a circle.

## Writing The Solution

Read the input, call `smallestLateness`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ant-nest-least-late-room-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: taking the earliest deadline first from the front.

**When the front is tricky, ask who should be last.**
