## Problem

**Build today's board from messages that come late, twice, and in the wrong order.**

```text
Input
1
{"messages": [{"shift": "SH-1", "version": 1, "start": "20:00", "worker": null}, {"shift": "SH-2", "version": 1, "start": "08:00", "worker": "W3"}, {"shift": "SH-1", "version": 3, "start": "22:30", "worker": "W7"}, {"shift": "SH-1", "version": 2, "start": "20:00", "worker": "W7"}, {"shift": "SH-2", "version": 2, "cancelled": true}]}

Output
{"board": {"SH-1": {"start": "22:30", "worker": "W7"}}, "ignored": 1}
```

`SH-1` keeps version 3, because version 2 came after it. `SH-2` is off the board.

## Understand The Problem

- The order of arrival says nothing about which message is newer; `version` does.
- An equal version is a repeat, so it is ignored too.
- A cancelled shift is off the board, but its version is still known.

> **Note:** The kept version of a deleted record is called a tombstone. Real systems throw tombstones away after some weeks, once no older message can still be on its way.

## Coming Up With The Solution

### Example 1: a cancel that overtakes its shift

Version 3 arrives first and cancels the shift. We note: highest is 3. Then version 2 arrives with a start and a worker. 2 is not above 3, so it is ignored, and the board stays empty. Version 4 opens the shift again, and now it is shown.

**Why this example?** The board is empty before and after version 2, so the board alone cannot tell you what to do.

### Brute force

For each message, search all earlier messages of that shift. The answers are right, but a day with 50,000 messages takes minutes.

### Optimal

Keep two dicts: the highest version of every shift, and the board. A message at or below the highest version is counted as ignored. Otherwise note its version, then put the shift on the board or take it off.

## Writing The Solution

Read the input, call `shift_board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per case and the extra space is O(shifts).

Common mistake: Keeping the version inside the board's row. The cancel removes the row, the version goes with it, and the late message comes in as if it were new.

**Delete the shift, but never the memory of its version.**
