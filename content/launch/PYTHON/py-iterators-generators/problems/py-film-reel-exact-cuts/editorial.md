## Problem

**How can you take frames from a one-time generator without losing any?**

```text
Input       Output
5 3         2 11 2
4 7 2 7 9   yes 4
cut 2       1 5
seek 7
rest
```

`cut 2` pulls 4 and 7. `seek 7` pulls 2 and then 7, so four frames are pulled. `rest` finds only 9.

## Understand The Problem

- All commands work on the same generator, so each one starts where the last one stopped.
- The pulled count shows every frame that left the reel, also the ones you did not keep.

> **Note:** a cut of size 0 must not pull anything.

## Coming Up With The Solution

### Example 1: a frame lost by mistake

Take frames `3 1 4` and `cut 1`. A `for` loop pulls 3 and keeps it, then pulls 1, sees that the list is full and breaks. Frame 1 is gone, and the pulled count says 2 instead of 1. Asking with `next` only once pulls 3 and stops.

**Why this example?** the damage is not in this cut but in the next command.

### Brute force

Store all frames in a list and move a position. That is correct, but here you get only a generator, and copying it into a list would pull everything at once.

### Optimal

Loop `range(k)` and call `next(reel, None)` inside, so the count is checked before the pull. Stop when the default comes back. Append to the same list. For `seek`, `x in reel` pulls items one by one and stops right after the first equal one, which is exactly what is asked. Every frame is pulled once in the whole run.

## Writing The Solution

Read the input, call `cut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(k).

Common mistake: `zip(reel, range(k))` looks neat but asks the reel before the range is found empty.

**A generator never gives an item back, so pull only what you will use.**
