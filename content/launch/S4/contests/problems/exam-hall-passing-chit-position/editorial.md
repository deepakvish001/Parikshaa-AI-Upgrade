## Problem

**Find where the chit is after `t` passes, or 0 if it has reached the table.**

```text
Input    Output
6 1 10   5
RRRRRL
```

From seat 1 the chit goes right to seat 5 in 4 seconds. Seat 6 points back to 5, so it swings. With 6 seconds left it is at seat 5 again.

## Understand The Problem

- Each seat has one fixed direction.
- The table is reached by passing left from seat 1 or right from seat `n`.
- `t` can be 10^15, so one pass per second is too slow.

> **Note:** When the next student has the other letter, he must be pointing straight back.

## Coming Up With The Solution

### Example 1: a swing on the left side

Row `RLL`, the chit starts at seat 3 with 4 seconds. It goes to seat 2 with 3 seconds left. Seat 2 says L, so it goes to seat 1. Seat 1 says R: seats 1 and 2 swing. At seat 2 with 3 seconds left, an odd number, it ends at seat 1.

**Why this example?** The walk and the swing both happen, and the parity is counted from the moment the swing is found.

### Brute force

Simulate every second. That is up to 10^15 passes.

### Optimal

Walk the chit while the next student has the same letter. Each such pass goes further in one direction, so there are fewer than n of them. If the next seat is outside the row, the answer is 0. If the next student has the other letter, the two swing for ever: an odd number of seconds left gives the next seat, an even number gives this seat. If the time runs out first, you are already at the answer.

## Writing The Solution

Read the input, call `whereIsChit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-hall-passing-chit-positio-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using the parity of the first `t` in place of the seconds left, or keeping `t` in a 32-bit integer.

**A huge number of steps usually means the path soon repeats, so find the loop.**
