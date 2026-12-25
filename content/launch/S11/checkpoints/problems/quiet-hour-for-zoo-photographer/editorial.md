## Problem

**Find the longest run of minutes, round the clock, in which no animal sleeps.**

```text
Input   Output
3 100   50
10 20
50 60
15 30
```

Sleep covers 10 to 29 and 50 to 59. The free stretches are 20 minutes (30 to 49) and 50 minutes (60 over midnight to 9).

## Understand The Problem

- A sleep includes its start minute and not its end minute.
- `b < a` means it wraps past midnight.
- Every day is the same, so the day is a circle.

> **Note:** The gap before the first sleep and the gap after the last one are one single stretch.

## Coming Up With The Solution

### Example 1: one long sleep with a short one inside

Take T = 60 with sleeps 5 to 40 and 10 to 15. After sorting, the furthest end is 40 even after the second sleep. The gap from 40 over midnight to 5 is 25 minutes.

**Why this example?** Using the end of the last sleep, 15, would give a wrong gap of 50.

### Brute force

Mark each minute and count the longest free run over two days. With T up to a billion it is far too slow.

### Optimal

Cut a wrapping sleep into `[a, T)` and `[0, b)`. Sort all pieces by start. Walk through them and keep `reach`, the furthest end so far. A positive `start - reach` is a quiet stretch. At the end add the circle gap: `first start + T - reach`. If the pieces cover everything, every gap is 0 or less and the answer is 0.

## Writing The Solution

Read the input, call `longestAwake`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:quiet-hour-for-zoo-photographe-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Forgetting to join the two ends of the day.

**On a circle, cut at one point, and then glue the two ends back.**
