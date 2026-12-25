## Problem

**Which class remembers actors on numbered lines without ever keeping one alive?**

```text
Input      Output
2 3 7      1 1
in 1       1 1
note 1 1   1 1
call 1     0 0
out 1      0 0
call 1     1 0
stale      0 0
call 2
```

Line 1 remembers actor 1. After `out 1` no owner is left, so the actor is destroyed: the call answers 0, the count is 0, and one written line is stale. Line 2 was never written.

## Understand The Problem

- An actor lives while a room or the hand holds a `shared_ptr` to them.
- The second number of each line shows whether your sheet secretly holds actors.

> **Note:** a blank line and a stale line both give an empty answer, but only the stale one is counted.

## Coming Up With The Solution

### Example 1: a line and a hand

Room 1 gets actor 1 and line 3 notes them. `take 3` gives the hand a second owner. `out 1` removes the first owner; one owner is left, so `call 3` still answers 1. `free` removes the last owner, the actor is destroyed, and now `call 3` answers 0 while `stale` answers 1.

**Why this example?** the same line gives two different answers although the sheet itself never changed.

### Brute force

Store only ids and, for every question, search all rooms and the hand for that id. It works, but it costs up to a thousand steps per line, and the class is not even told about the rooms.

### Optimal

A `weak_ptr` watches an object that `shared_ptr` owners keep alive, and adds nothing to `use_count`. Store one per line. `call` returns `lock()`, which is a real `shared_ptr` while the actor exists and empty otherwise, so the caller can safely keep it. `stale` checks `expired()` on the written lines only, using a `bool` for each line, because a default `weak_ptr` is expired as well.

## Writing The Solution

Make one `CallSheet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * m) and the extra space is O(m).

Common mistake: storing `shared_ptr` on the sheet; then nobody who was noted ever leaves.

**Own with shared_ptr, only watch with weak_ptr, and lock before you use it.**
