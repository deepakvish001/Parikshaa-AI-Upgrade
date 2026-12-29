## Problem

**Run as much together as possible without letting two calls disturb each other.**

```text
Input
1
{"tools": {"room_status": {"reads": [["room", "room"]], "writes": []}, "set_status": {"reads": [], "writes": [["room", "room"]]}}, "calls": [{"id": "c1", "tool": "set_status", "args": {"room": "204"}}, {"id": "c2", "tool": "set_status", "args": {"room": "204"}}, {"id": "c3", "tool": "room_status", "args": {"room": "310"}}], "limit": 1}

Output
[["c1"], ["c2"], ["c3"]]
```

The two writes of room 204 need two batches. With a limit of 1 even the free call `c3` needs a batch of its own.

## Understand The Problem

- Three pairs can clash: write with write, write with read, read with write.
- A missing argument is no reason to relax. A list of all rooms reads room 204 too.
- The order of clashing calls is the model's order, and the answers rely on it.

> **Note:** The results still go back in the order of the calls, each with its ID, whatever batch they ran in.

## Coming Up With The Solution

### Example 1: a floor that is made ready for a wedding

The calls are: list all rooms, block room 5, block room 6, read room 9. The list goes into batch 1. Both blocks write a room that the list reads, so they go into batch 2, and they do not clash with each other. The read of room 9 clashes with nobody and joins batch 1. Two batches in place of four calls in a row.

**Why this example?** It has a call for all rooms, two writes side by side and a late call that moves forward.

### Brute force

Fill batch after batch: from the calls that still wait, take each one that no earlier waiting call blocks. It gives the same plan and looks at the same calls in every round.

### Optimal

For each call list what it reads and writes, with a sign for "all". Compare it with every earlier call and note the last batch where it clashes. Start one batch later, pass the full ones, and open a new batch if needed.

## Writing The Solution

Read the input, call `plan_batches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c^2 · p^2) per case and the extra space is O(c · p).

Common mistake: Looking only at the names of the tools. "Two different tools" says nothing: moving a guest and sending cleaners are two tools and one room.

**Not the tool decides, but the thing that it touches.**
