## Problem

**Write each entry's time and date as points on a circle, and find how many minutes separate it from the closing time.**

```text
Input            Output
1                0.000000 1.000000 0.000000 1.000000 120.000000
3 1320           1.000000 0.000000 0.000000 -1.000000 480.000000
2024 1 1 0 0     -0.130526 0.991445 0.000000 1.000000 90.000000
2024 7 2 6 0
2023 1 1 23 30
```

At 06:00 a quarter of the day is over, so the point is (1, 0). The gate closes at minute 1320, and from there to 06:00 are 2 hours before midnight and 6 after: 480 minutes.

## Understand The Problem

- The date counts whole days before it, so 1 January gives (0, 1) in every year.
- The length of the year matters twice: in the days before March and later, and in the number you divide by.
- The gap is never more than 720.

> **Note:** One number is not enough. The sine alone is 0 both at midnight and at noon; with the cosine, every minute has its own point.

## Coming Up With The Solution

### Example 1: a late student

The gate closes at 23:40, minute 1420. A student comes at 00:15, minute 15. The difference is 1405. The other way round is 1440 - 1405 = 35 minutes, and that is the gap.

**Why this example?** The plain difference says almost a day, but the student is only a little late.

### Brute force

Add up the month lengths for each entry, and step round the clock both ways until you meet the gate. With 15,000 entries that can be about ten million steps.

### Optimal

A table of the days before each month replaces the adding, and leap years add one day after February. The part of the round that is over, times 2π, is the angle. For the gap, two minutes cut the day into two arcs. One is the difference, the other is 1440 minus it, and the shorter one is the answer. All of this works on whole columns at once.

## Writing The Solution

Read the input, call `gate_features`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Counting 1 January as day 1. Every date is then turned by one day, which is small enough to stay unseen.

**What comes round again belongs on a circle, not on a line.**
