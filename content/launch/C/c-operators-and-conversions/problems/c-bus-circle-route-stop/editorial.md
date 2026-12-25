## Problem

**How do you find the stop on a circle when a move can go back?**

```text
Input   Output
5 3     1 2 2
7       0 -3 4
-3      -1 -4 0
-9
```

Seven ahead on five stops is one round and two more, so the bus is at stop 2. Three back from stop 2 counts to `-1`, which is stop 4. Nine back from stop 4 ends at stop 0.

## Understand The Problem

- `/` and `%` on negative numbers follow C: the fraction is dropped towards zero.
- The stop is always from `0` to `k - 1`, even when the remainder is negative.

> **Note:** `full_rounds` and `left_steps` may be negative, the stop may not.

## Coming Up With The Solution

### Example 1: a move back over the start

Take `k = 6`, the bus at stop 2 and the move `-9`. C gives `-9 / 6 = -1` and `-9 % 6 = -3`. Now `2 + (-3) = -1`, which is not a stop. Adding `6` gives `5`, and `5 % 6` is still `5`. Three stops back from stop 2 is indeed stop 5: stop 1, stop 0, stop 5.

**Why this example?** the remainder alone was negative, and one extra `k` repaired it.

### Brute force

Move one stop at a time and jump from `k - 1` to `0`. It is right, but two thousand moves of two billion stops are far too many steps.

### Optimal

`s % k` lies between `-(k - 1)` and `k - 1`. Adding `now` keeps it above `-k`, so adding `k` once makes it zero or more. A last `% k` brings it back below `k`. All numbers stay small, because `k` is at most a million.

## Writing The Solution

Read the input, call `stop_after`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `(now + s) % k` and believing the answer is never negative; in C it can be.

**In C the remainder has the sign of the left number, so fix negative ones yourself.**
