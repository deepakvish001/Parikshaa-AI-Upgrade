## Problem

**Which single call builds the stepped room numbers and keeps `last` when the steps reach it?**

```text
Input       Output
3           5 101 103 105 107 109
101 109 2   3 10 14 18
10 20 4     0
7 3 1
```

From `101` in steps of `2` we get `101, 103, 105, 107, 109`. The last one equals `last`, so there are five rooms. From `10` in steps of `4` the next number after `18` would be `22`, which is past `20`.

## Understand The Problem

- `last` is a limit, and it is allowed as a room number.
- All three values are whole numbers, so the array holds whole numbers of dtype `int64`.

> **Note:** `np.arange` behaves like Python's `range`: the stop value is left out.

## Coming Up With The Solution

### Example 1: a short wing

Take `first = 3`, `last = 12`, `step = 3`. The stop we pass is `13`. NumPy takes `3`, then `6`, `9` and `12`. The next number would be `15`, which is not below `13`, so it stops there. With a stop of `12` the room `12` would be lost. With a stop of `15` nothing changes here, but other boards would get an extra room.

**Why this example?** here `last` is exactly on a step, which is the case where the choice of stop matters.

### Brute force

A `while` loop starts at `first`, appends the number and adds `step` as long as it is not bigger than `last`. It is correct, but it is several lines for something NumPy does in one call.

### Optimal

Call `np.arange(first, last + 1, step, dtype=np.int64)`. Because every number is whole, adding one to `last` is enough to let `last` in, and no larger number can slip through: the next whole number is `last + 1`, which is the stop itself. When `first` is bigger than `last`, the call returns an empty array without any special code.

## Writing The Solution

Read the input, call `room_numbers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total rooms) and the extra space is O(rooms in one case).

Common mistake: passing `last` as the stop, which silently drops the final room, or passing `last + step`, which can add a room that does not exist.

**In `arange` the stop is a door that stays shut.**
