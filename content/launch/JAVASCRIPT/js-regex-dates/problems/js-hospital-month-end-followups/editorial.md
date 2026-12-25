## Problem

**How do you add months to a date when months have different lengths?**

```text
Input            Output
2                2026-02-28 2026-03-30 2026-04-30
2026-01-30 1 3   2026-07-15 2026-10-15
2026-04-15 3 2
```

From 30 January the three target months are February, March and April. February is too short, so the visit is on its last day, and the later visits use 30 again.

## Understand The Problem

- Every visit is counted from `start`, not from the visit before.
- A start at a month end stays at month ends.

> **Note:** `Date.UTC` takes month 0 for January and rolls large months into later years.

## Coming Up With The Solution

### Example 1: a start on 31 December

Start `2026-12-31` with gap 2. It is a month end. Visit 1 is in month number `11 + 2 = 13`, which `Date.UTC` reads as February 2027. Day 0 of month 14 is the last day of February, the 28th. Visit 2 is month 15, April 2027, whose last day is the 30th.

**Why this example?** it shows the roll into the next year and two short months.

### Brute force

Keep a table of month lengths, add the leap year rule by hand and step through the months. It works, but the rule for 1900 and 2000 is easy to get wrong.

### Optimal

Split the text into numbers and subtract 1 from the month. `Date.UTC(y, m + 1, 0)` is the last day of month `m`, leap years included. The start is a month end when its day equals that length. For visit `i` the month index is `month - 1 + gap * i`; take its length, choose the day, and format with `toISOString().slice(0, 10)`. Use only UTC methods, so the time zone never matters.

## Writing The Solution

Read the input, call `followUps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * count) and the extra space is O(1).

Common mistake: calling `setUTCMonth` on the 31st and getting a date in the month after the one you wanted.

**Decide the day after you know how long the target month is.**
