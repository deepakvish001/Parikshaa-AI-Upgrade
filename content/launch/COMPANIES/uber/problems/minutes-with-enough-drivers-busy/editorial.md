## Problem

**Find the total and the longest time during which at least k different drivers are busy.**

```text
Input     Output
6 2       13 10
1 0 10
1 5 20
2 8 14
3 12 18
2 30 35
3 32 40
```

Drivers 1 and 2, then 1 and 3, cover 8 to 18 together, and drivers 2 and 3 cover 32 to 35.

## Understand The Problem

- Times are half open: a ride `[s, e)` lasts `e - s` minutes.
- Two rides of one driver that overlap count as one busy driver.
- A change of drivers at one minute does not break a stretch.

> **Note:** Counting rides instead of drivers is the usual trap.

## Coming Up With The Solution

### Example 1: a shared ride and a second driver

Take driver 1 with rides 0 to 6 and 2 to 9, and driver 2 with 4 to 12, and k = 2. Driver 1 is one piece 0 to 9. Both drivers are busy from 4 to 9, so the answer is 5 and 5.

**Why this example?** Counting rides would report two busy drivers already at minute 2.

### Brute force

For every gap between two times, check all rides. With 30000 rides that is about two billion checks.

### Optimal

Sort the rides by driver and start and merge each driver's overlaps. Each piece gives +1 at its start and -1 at its end. Walk the ends in time order: before applying events at a new time, add the gap to the total and the current stretch if the count is at least k, else reset the stretch.

## Writing The Solution

Read the input, call `busyMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:minutes-with-enough-drivers-bu-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Judging the count between two events at the same minute, which cuts a stretch that should continue.

**Make each identity count once, then sweep.**
