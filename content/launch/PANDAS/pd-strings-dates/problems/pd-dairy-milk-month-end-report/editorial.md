## Problem

**For each month in the range, what is the month's last day, its litres, and how early did its entries stop?**

```text
Input           Output
1               3
3               2024-04-30 30 2
2024-06-30 40   2024-05-31 0 NaN
2024-04-10 25   2024-06-30 40 0
2024-04-28 5
```

April adds 25 and 5 litres, and the 28th is 2 days before the 30th. May lies between the first and last entry, so it appears with `0` and `NaN`. The June entry is on the 30th, so its gap is 0.

## Understand The Problem

- The range is from the first month to the last, with no holes.
- The notes are not in order.
- The last day depends on the month and on leap years.

> **Note:** the same month name in two years is two different months.

## Coming Up With The Solution

### Example 1: a quiet April

Entries are 20 March for 6 litres and 2 May for 4 litres. The bins are March, April and May. March ends on the 31st, so its gap is 11. April has no entry: total 0 and gap `NaN`. May shows 4 litres and a gap of 29.

**Why this example?** April has no row in the table but must be printed.

### Brute force

Keep a total and a largest day for each pair of year and month, then walk the calendar month by month. The last day is the day before the next month begins. It is `O(k + m)` for `m` months but needs care at December.

### Optimal

With the dates as the index, `resample("ME")` builds one bin for every month from the first to the last, including empty ones. The sum of an empty bin is 0, and its largest date is `NaT`. The label of a bin is the true month end, so `end - latest` gives the gap with no calendar rules of your own.

## Writing The Solution

Read the input, call `month_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k + m) and the extra space is O(k + m).

Common mistake: grouping by a month taken from each row. A month without rows then disappears from the report.

**`resample` follows the calendar, while `groupby` only knows the rows you have.**
