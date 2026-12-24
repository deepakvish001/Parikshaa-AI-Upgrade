## Problem

**Find the largest total of a stretch of days where at most one day may be shut for a fee.**

```text
Input         Output
5 2           9
4 -1 -8 5 3
```

All five days with the -8 day shut give 11 from the open days, minus the fee 2, so 9.

## Understand The Problem

- The stretch is made of neighbouring days.
- Shutting removes the day's number and costs f.
- The stretch must keep at least one open day.

> **Note:** State: the last day of the stretch and whether the shut day is used. Transition: add today, start again, or shut today. Base case: the first day alone.

## Coming Up With The Solution

### Example 1: a loss in the middle

Take f = 1 and days 2, -6, 3. Start: plain 2, best 2. Day -6: plain -4, shut 2 − 1 = 1. Day 3: plain 3, shut 1 + 3 = 4. The best is 4.

**Why this example?** It shows that the shut value can carry a good start across one bad day.

### Brute force

Try every start, every end and every shut day. With 100000 days that is far beyond reach.

### Optimal

A best stretch ends on some day, so compute the best one ending on each day. Without a shut day it is today alone or yesterday's stretch plus today. With one, either yesterday already used it and today is added, or today is shut after yesterday's open stretch. Read the old plain value before you replace it.

## Writing The Solution

Read the input, call `bestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:market-run-one-closed-day-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: starting the answer at 0. A season with only losses must give its smallest loss.

**One extra yes-or-no in the state handles one special use.**
