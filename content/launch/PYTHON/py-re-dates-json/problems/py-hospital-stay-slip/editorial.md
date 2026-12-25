## Problem

**How long was the stay, in hours and in calendar dates?**

```text
Input                               Output
2                                   2026-03-11 Wed 0d 11h 30m 1 0
10/03/2026 22:00 11/03/2026 09:30   INVALID
29/02/2026 10:00 02/03/2026 10:00
```

The first patient stayed 11 hours 30 minutes over one midnight and no Sunday. The second line names 29 February 2026, which does not exist.

## Understand The Problem

- A `timedelta` counts full days of 24 hours.
- Nights count changes of the date, so they can be larger than the full days.

> **Note:** strptime raises `ValueError` for a date that is not in the calendar.

## Coming Up With The Solution

### Example 1: a short night stay

Take 01/06/2026 23:00 to 02/06/2026 01:00. The difference is 0 days and 7200 seconds, so 0d 2h 0m. The two dates differ by one, so one night. Both are weekdays, so no Sunday.

**Why this example?** it shows that the two ways of counting days give different answers.

### Brute force

Step from the first date to the last with `timedelta(days=1)` and test the weekday of each date. Over a century that is about 36500 steps a stay, which is slow but plain.

### Optimal

Parse both strings with one format, reject a bad or backward pair, and subtract. Use `divmod` on `.seconds` for hours and minutes. Day number 7, 14, 21 and so on is a Sunday, so the Sundays between two dates are `end // 7 - (start - 1) // 7`. Finally `strftime` writes the date and the weekday.

## Writing The Solution

Read the input, call `slip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: using `gap.days` as the number of nights, which misses a midnight crossed in a short stay.

**Hours come from date-times, calendar days come from dates.**
