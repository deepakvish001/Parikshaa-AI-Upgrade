## Problem

**For each weekday of leaving, how many runs were there and how long was the longest one in minutes?**

```text
Input                               Output
1                                   Mon=2/150 Wed=1/120
3
2024-03-04 10:00 2024-03-04 12:30
2024-03-06 10:00 2024-03-06 12:00
2024-03-11 08:00 2024-03-11 09:00
```

Two runs left on a Monday, of 150 and 60 minutes, so Monday shows 2 and 150. The single run of Wednesday, from 10:00 to 12:00, gives `Wed=1/120`.

## Understand The Problem

- The group comes from the leaving time only.
- A run can be longer than one day.
- Days with no run are not printed, and the order is the order of the week.

> **Note:** a difference of two dates is a length of time, not a number.

## Coming Up With The Solution

### Example 1: a two day run

A train leaves on Friday at 22:00 and reaches on Sunday at 01:00. The difference is 1 day and 3 hours. In total that is 97200 seconds, so 1620 minutes. It belongs to `Fri`. The part below one day is only 3 hours, or 180 minutes, which is not the run time.

**Why this example?** it crosses two midnights, so both the weekday rule and the length rule are tested.

### Brute force

Turn each time into minutes since a fixed day with `datetime`, and keep a counter and a maximum for each of the seven weekdays. It is `O(k)`, but you write the parsing and the bookkeeping by hand.

### Optimal

Parse both columns with `pd.to_datetime`. Their difference is a timedelta column, and `.dt.total_seconds() // 60` gives whole minutes. `.dt.dayofweek` of the leaving column gives 0 for Monday up to 6 for Sunday. Group the minutes by that number and ask for `size` and `max`. `groupby` sorts the numbers, so the week is already in order, and a small list turns each number into its name.

## Writing The Solution

Read the input, call `weekday_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k) and the extra space is O(k).

Common mistake: using `.dt.seconds` for the length. It holds only the seconds left over after whole days are taken out.

**Group by the weekday number and name it only when printing.**
