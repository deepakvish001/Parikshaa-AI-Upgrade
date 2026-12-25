## Problem

**Write the room number on going in and its negative on coming out, over the whole round.**

```text
Input   Output
3       4 7 -7 9 -9 -4
4 7 9
```

4 is entered first. 7 has nothing behind it, so its two entries stand together. The same happens for 9. Then 4 is closed.

## Understand The Problem

- Each number is a room, and `-1` means no door on that side.
- The first number is the main room.
- The answer has two entries for every room.

> **Note:** This is exactly what the call stack of a recursive walk does: a call starts, works, and ends.

## Coming Up With The Solution

### Example 1: a small branch and a tip

Take `8 3 6 -1 1`. Enter 8, enter 3, enter 1, leave 1, leave 3, enter 6, leave 6, leave 8. So the register is 8 3 1 -1 -3 6 -6 -8.

**Why this example?** It shows that a room stays open while all the rooms behind it are visited.

### Brute force

Keep your own stack with a note of how far each room has got. It is O(n), but you manage the stages yourself.

### Optimal

A recursive call is a visit to a room. Add the number as the call starts, make the two calls for the rooms behind, and add the negative number just before the call returns. Each room is entered and left once, so there are two entries per room.

## Writing The Solution

Read the input, call `guardLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-guard-in-out-log-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing the exit between the two calls, which closes a room while a room behind it is still unvisited.

**A call adds one entry when it starts and one when it ends.**
