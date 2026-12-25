## Problem

**With equal weighings on one scale, meet every truck time and finish as early as possible.**

```text
Input   Output
3 3     10
0 10
1 4
7 11
```

The scale is free at minute 0, yet starting then ruins the second lot. Waiting one minute lets all three through by minute 10.

## Understand The Problem

- All lots take the same `p`, which is what makes a fast method possible.
- Idle time on purpose is allowed and sometimes needed.
- `-1` means no timing at all can work.

> **Note:** A minute is dangerous when starting there would push some group of later, urgent lots past its truck.

## Coming Up With The Solution

### Example 1: a patient lot and an urgent one

Take `p = 10`, lots (0, 100) and (1, 11). The urgent lot alone, packed before 11, starts at 1. Since 1 is below 1 + 10, no weighing may start between -9 and 1. So minute 0 is banned, and the answer is 21.

**Why this example?** The most-urgent rule alone starts the patient lot at 0 and fails.

### Brute force

Try every order of the lots. Twelve lots already give hundreds of millions of orders.

### Optimal

Take arrival times from the latest. For every truck time `D`, keep the latest minute at which the lots arriving at or after `r` and due by `D` can start, packed backwards and skipping known gaps. If the smallest such minute `c` is below `r`, print `-1`. If it is below `r + p`, any weighing started strictly between `c - p` and `r` would still run at `c`, so ban those starts. Finally weigh the most urgent arrived lot, never starting in a banned gap. This ends as early as possible.

## Writing The Solution

Read the input, call `closingMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wait-or-weigh-equal-lots-run]]

The time complexity is O(n^2 log n) and the extra space is O(n).

Common mistake: deciding to wait by looking only at the next urgent arrival. A group of several lots can force the wait.

**First find the minutes that must not start anything, then be greedy.**
