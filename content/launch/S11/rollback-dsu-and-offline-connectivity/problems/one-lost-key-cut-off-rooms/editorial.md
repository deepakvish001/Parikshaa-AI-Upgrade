## Problem

**For each key, count the rooms that cannot reach a stairway when that key alone is missing.**

```text
Input     Output
4 3 2 1   3 2
1
1 2 1
2 3 2
3 4 0
```

The free door 3-4 is always joined. Without key 1 the door to room 1 is shut, so three rooms are stranded. Without key 2 room 2 still reaches room 1, and rooms 3 and 4 do not.

## Understand The Problem

- A door with `c = 0` works in all `k` cases.
- Each case removes one key only, not the earlier ones.
- A stranded room is counted once, whatever its group size.

> **Note:** The `k` cases share almost all their doors. The aim is to join shared doors once.

## Coming Up With The Solution

### Example 1: a line with four rooms

Rooms 1-2-3-4 in a line, stairway at room 1, keys 1, 2, 3 from left to right. While solving keys 1 and 2, the door of key 3 is joined once. Then key 1 is answered with the door of key 2 added, and key 2 with the door of key 1 added. The answers are 3 and 2.

**Why this example?** It shows the sharing: one union serves both keys.

### Brute force

Search the building once for every key. With 30000 keys and 65000 rooms and doors this is about 2 billion steps.

### Optimal

Solve a range of keys `[low, high]` knowing that all doors of keys outside the range are joined. For the left half, join the doors of the right half and recurse; then undo, and do the same the other way. Each door is joined once per level, about 15 times. To undo, never compress paths and always hang the smaller group under the larger, then save the child, the old stairway flag and the old counter. A counter of rooms in groups with a stairway changes only when a flagged and an unflagged group join. At one key, the answer is `n` minus that counter.

## Writing The Solution

Read the input, call `strandedRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-lost-key-cut-off-rooms-run]]

The time complexity is O((n + m log k) log n) and the extra space is O(n + m).

Common mistake: undoing the parents but not the flag or the counter. Later keys then see doors that were removed.

**Answers that each leave one thing out can share their work by halving.**
