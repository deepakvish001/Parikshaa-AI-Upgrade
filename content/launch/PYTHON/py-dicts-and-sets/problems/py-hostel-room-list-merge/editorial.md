## Problem

**How do you build this term's list from two dictionaries and then list the students room by room?**

```text
Input     Output
2 1       asha 12
asha 12   om 7
om 7      uma 3
uma 3     12: asha
          7: om
          3: uma
```

`uma` appears only in the changes, so she is added after `asha` and `om`. All three rooms differ, so each room line has one name.

## Understand The Problem

- The inputs must stay as they were.
- Several students may share a room, so a room maps to a list.

> **Note:** room 0 is a message that a student left, not a real room.

## Coming Up With The Solution

### Example 1: a move and a leaver

Copy `{ram: 2, lata: 3}`. The change `ram 3` writes to an existing key, so `ram` stays first. The change `lata 0` pops her. The result is `ram 3`, and the rooms are `3: ram`.

**Why this example?** one change keeps a place and the other removes a name.

### Brute force

Store pairs in a list and search it for every change. It is correct, but each search walks the whole list, so two long lists mean millions of comparisons.

### Optimal

`dict(old)` makes a separate copy with the same order. For each change, `pop(name, None)` when the room is 0, otherwise assign, which updates in place or appends a new key. To invert, walk `current.items()` and use `rooms.setdefault(room, []).append(name)`, so no name is lost.

## Writing The Solution

Read the input, call `merge_lists, by_room`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: writing `{room: name for name, room in current.items()}`, which keeps one name per room.

**Copy before you merge, and invert into lists.**
