## Problem

**Which log does a paused ward round write when it is resumed, stopped or interrupted by an alarm?**

```text
Input   Output
2 4     start
a1 a2   bed a1
next    leave a1
next    bed a2
next    leave a2
next    end 2
        done 2
        done -
```

Each `next` after the first marks the bed as checked, logs `leave` and moves on. After bed `a2` there is nothing left, so `end 2` is logged and the call returns 2.

## Understand The Problem

- `return` and `throw` act at the `yield` where the generator is paused.
- A generator that has not started has no open `try`, so it logs nothing.

> **Note:** a finished generator answers `next` with no value.

## Coming Up With The Solution

### Example 1: a stop in the middle

Beds `p` and `r`. The first `next` logs `start` and pauses at `p`. A second `next` counts `p`, logs `leave p` and pauses at `r`. Now `return("tea")`: the generator acts as if `return` stood at the `yield`. The inner `finally` logs `leave r`, the outer one logs `end 1`, and the result is `done tea`.

**Why this example?** it shows both cleanup lines running although no code after the `yield` ran.

### Brute force

Write an iterator object by hand with flags and repeat the cleanup in `next`, `return` and `throw`. It is linear too, but each new way of leaving a bed needs its own copy of the log lines, and one is soon forgotten.

### Optimal

Nest two `try` blocks. The inner one holds `yield bed`, then the count, a `catch` for alarms and a `finally` that logs `leave`. The outer one surrounds the loop and logs `end` in its `finally`. A `catch` that does not throw again lets the loop continue, so the same `throw` call returns the next bed.

## Writing The Solution

Read the input, call `nightRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(1).

Common mistake: putting the `leave` line after the `try` block instead of in `finally`; a stop then skips it.

**Cleanup of a paused generator belongs in `finally`.**
