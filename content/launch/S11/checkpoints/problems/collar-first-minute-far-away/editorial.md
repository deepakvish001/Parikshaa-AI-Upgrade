## Problem

**Find the first minute at which an animal that repeats a daily path is at least `d` away from the start.**

```text
Input   Output
5       7
EENW
```

The day `EENW` ends at (1, 1). During the first day the distance is at most 3. On the second day every point is shifted by (1, 1), and position 3 is the first to reach 5, which is minute 7.

## Understand The Problem

- The position at minute `k·n + j` is the position of minute `j` plus `k` times the shift of one day.
- If the day ends at the start and day one stays below `d`, the alarm never rings.
- The minute can be near 10^14.

> **Note:** The distance is not monotone in time, so you cannot binary search on the minute.

## Coming Up With The Solution

### Example 1: a long trip out and a small drift

Take `d = 6` and `EEEEEWWWWN`, which ends at (1, 1). Position 5 is at (5, 0) on the first day, with distance 5. On the second day it is at (6, 1), with distance 7. Position 4, at (4, 0), reaches 6 on the second day too and comes first, at minute 14.

**Why this example?** The end of the second day is at (2, 2), only distance 4, yet the alarm rang during that day.

### Brute force

Walk minute by minute. With a drift of 1 per day and 10^5 letters this takes about 10^14 steps.

### Optimal

First walk one day and stop if the alarm rings. If the day's shift is zero, answer -1. Otherwise fix a position `j`. Its distance after `k` days is a sum of two absolute values of lines in `k`, so it is convex. It is below `d` at `k = 0`, so the values of `k` below `d` form one stretch from 0, and after it the alarm condition always holds. Binary search the first such `k`, and keep the smallest `k·n + j`.

## Writing The Solution

Read the input, call `firstFarMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:collar-first-minute-far-away-run]]

The time complexity is O(n log d) and the extra space is O(n).

Common mistake: Looking only at the ends of days to decide which day matters.

**When a pattern repeats with a shift, study one position of the pattern across all the repeats.**
