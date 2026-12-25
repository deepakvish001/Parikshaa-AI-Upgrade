## Problem

**Follow the commands and report how many rooms hold a packet and where the trolley stops.**

```text
Input    Output
3        3 2
DFFDFD
```

In sample 1 the trolley leaves a packet in room 1, walks to room 3 and leaves another. The next F cannot go ahead, so it turns and reaches room 2, where the last D leaves one more. The trolley ends in room 2.

## Understand The Problem

- `n` is the number of rooms and the string gives the commands in order.
- `D` works like a switch: it puts a packet or takes it back.
- With one room, `F` never moves the trolley.

> **Note:** The turn at the wall and the move happen in the same command.

## Coming Up With The Solution

### Example 1: a short corridor with a turn at the end

Take 2 rooms and the commands FFD. The first F reaches room 2. The second F finds no room ahead, turns around and returns to room 1. D leaves a packet there. The answer is 1 packet and room 1.

**Why this example?** It hits the wall once. A program that only turns, or only stays, prints another room.

### Brute force

Keep a list of the rooms with a packet and search it on every D. With 100000 commands the list can grow long, so this wastes time although each answer is right.

### Optimal

The state is small: the room, the direction and one mark per room. Store the direction as +1 or -1. For F, look at room plus direction first; if it is outside the corridor, flip the direction, then move. For D, flip the mark of the room and add 1 or subtract 1 from the count. One pass over the commands is enough.

## Writing The Solution

Read the input, call `trolleyRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ward-trolley-packets-in-rooms-run]]

The time complexity is O(n + m), m is the number of commands and the extra space is O(n).

Common mistake: forgetting that D can take a packet back, so the count only ever grows.

**Write down the whole state first, then handle one command at a time, and test the smallest size on its own.**
