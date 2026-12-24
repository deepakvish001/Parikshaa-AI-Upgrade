## Problem

**Find for every room how late it may start without making the nest finish after hour T.**

```text
Input     Output
4 3       2 0 0 0
3 5 2 4
1 3
2 3
3 4
```

T is 11 because room 2, room 3 and room 4 form a chain of 5 + 2 + 4 hours. Room 1 ends at hour 3, and room 3 does not start before 5 anyway, so room 1 has 2 spare hours.

## Understand The Problem

- Earliest start of a room is the latest finish among the rooms before it.
- `T` is the finish hour of the whole nest.
- A room with spare 0 is on a longest chain.

> **Note:** The delay may use the spare time of later rooms too, so compare with their latest start, not their earliest.

## Coming Up With The Solution

### Example 1: slack that passes along a chain

Take rooms with times 1, 1, 9 and rules `1 2` only. T is 9. Room 3 has 0 spare. Room 2 may end at 9, so it has 7 spare. Room 1 may end at 8, because room 2 may start at 8, so room 1 also has 7.

**Why this example?** Room 1 has 7 spare hours although room 2 starts right after it at the earliest. Looking only at the earliest starts would give 0.

### Brute force

Apply every rule again and again until no time changes, forwards and then backwards. A long chain needs tens of thousands of rounds.

### Optimal

Build a topological order. Going forward, set each later start to the largest finish of earlier rooms, and keep `T`. Going backwards, set the latest finish of a room to `T`, or lower it to `end[v] - t[v]` for every later room `v`. The answer is `end - t - start`.

## Writing The Solution

Read the input, call `spareHours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ant-rooms-that-can-wait-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: taking the earliest start of the next room as the limit.

**Spare time needs two passes: forward for earliest, backward for latest.**
