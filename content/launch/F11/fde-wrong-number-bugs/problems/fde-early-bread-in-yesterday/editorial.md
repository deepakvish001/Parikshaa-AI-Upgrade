## Problem

**Put every bill under the working day of the branch that wrote it.**

```text
Input
1
{"first": "2026-03-16", "last": "2026-03-16", "branches": [{"name": "Kothrud", "clock": 330, "day_starts": 240}], "bills": [{"branch": "Kothrud", "at": "2026-03-16T12:15:00Z", "paise": 12000}, {"branch": "Kothrud", "at": "2026-03-16T10:00:00Z", "paise": 45000}]}

Output
{"Kothrud": [{"bills": 2, "day": "2026-03-16", "opened": "15:30", "paise": 57000}]}
```

Both bills are in the afternoon, far from any beginning of a day. Whether the day is cut in UTC or on the wall, they fall on Monday, so this report was always right.

## Understand The Problem

- `clock` turns UTC into wall time, and `day_starts` moves the beginning of the day.
- The window for the store and the dates in the report must use the same day.
- A day without bills has a row too.

> **Note:** A clock that changes in summer needs a real time zone, `zoneinfo` in Python, and not a fixed number of minutes. Ask the customer which of their branches have one.

## Coming Up With The Solution

### Example 1: one bill, two branches

It is 23:00 UTC on Sunday. In Kolkata the wall shows 04:30 on Monday, after the start at 04:00, so the bill is Monday's. In Dubai it shows 03:00 on Monday, before the start, so the bill is Sunday's.

**Why this example?** The same moment has two right answers, and only the branch can say which.

### Brute force

Turn all times into seconds on the wall clock. For each date look through all bills for those between two beginnings. It is right, and it reads every bill once for each day.

### Optimal

Work out the window on the wall: from `first` at `day_starts` to the day after `last` at `day_starts`. Take `clock` away from both ends and ask the store once. For each bill add `clock`, take `day_starts` away, and the date that is left is its working day.

## Writing The Solution

Read the input, call `daily_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d + b) per branch and the extra space is O(d).

Common mistake: Mending only the date of each bill. The middle of the month is then right, but the first morning is still missing, because nobody asked the store for it.

**Cut days on the customer's clock, in the question and in the answer.**
