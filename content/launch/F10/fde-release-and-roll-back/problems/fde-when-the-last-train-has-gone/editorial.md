## Problem

**Find the first moment at which the whole update fits into one of the customer's nights.**

```text
Input
2
{"now": "2026-12-29T14:00", "minutes": 90, "metro": {"ahead": 330, "nights": {"mon": ["23:50", "04:40"], "tue": ["23:50", "04:40"], "wed": ["23:50", "04:40"]}, "no_work": []}}
{"now": "2026-12-29T18:40", "minutes": 90, "metro": {"ahead": 330, "nights": {"mon": ["23:50", "04:40"], "tue": ["23:50", "04:40"], "wed": ["23:50", "04:40"]}, "no_work": ["2026-12-29"]}}

Output
"2026-12-29T18:20"
"2026-12-30T18:20"
```

In case 1 the clock there says 19:30. The window of Tuesday begins at 23:50, and minus 330 minutes that is 18:20 UTC.

## Understand The Problem

- Weekday and blocked date belong to the day the window **begins**, by the metro's clock.
- The answer may be `now` itself, in the middle of a night.
- A window is judged by its rest after the start, not by its full length.

> **Note:** Many places change their clocks twice a year. Then use a time zone database, not one fixed number.

## Coming Up With The Solution

### Example 1: a metro 9 hours ahead

`now` is 16:00 UTC on Sunday, so 01:00 on Monday there. Sunday's window is 23:30 to 04:00, and the update needs 60 minutes. The later of 23:30 and 01:00 is 01:00, it ends at 02:00, and the answer is 16:00 UTC.

**Why this example?** Only yesterday's window helps, and today's date alone would miss it.

### Brute force

List all windows of three months and try `now` and each beginning against all of them. Right, but about 90 windows are compared with 90 beginnings.

### Optimal

Move `now` into the metro's clock. Go through its dates from yesterday on. Skip blocked dates and days without a window, push the end to the next day if needed, and start at the later of `now` and the beginning. The first that ends in time is the answer, moved back to UTC.

## Writing The Solution

Read the input, call `next_start`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) for d days looked at, about 80 at most and the extra space is O(1).

Common mistake: Comparing the `no_work` date with the UTC date. For windows after midnight the two dates differ.

**Think in the customer's clock, and change to UTC only at the door.**
