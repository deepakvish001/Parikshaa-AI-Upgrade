## Problem

**How many days have no reading, and where is the longest unbroken stretch of them?**

```text
Input           Output
1               5 5 2024-07-03
4
2024-07-08 12
2024-07-01 0
2024-07-05 -
2024-07-02 3
```

The log runs from 1 to 8 July. Readings exist on the 1st, 2nd and 8th. The dash on the 5th does not cover that day, so the 3rd to the 7th are 5 missing days in one run.

## Understand The Problem

- The range uses every date in the log, also rows with a dash.
- A day is covered if any of its rows has a number.
- A reading of 0 mm is a real reading.

> **Note:** a missing day is often not a row at all.

## Coming Up With The Solution

### Example 1: a broken week

Rows are 10 June with 4, 13 June with a dash and 14 June with 0. The range is 10 to 14 June. The 14th is covered by its 0. The missing days are the 11th, 12th and 13th, so the answer is 3, 3 and 11 June.

**Why this example?** it mixes days that were never written with a day that holds only a dash.

### Brute force

Put the covered dates in a set and step one day at a time through the range, growing a counter on missing days and resetting it on covered ones. It is `O(d)` for `d` days, with a loop you manage by hand.

### Optimal

`pd.date_range` lists every day of the range, and `isin` removes the covered ones. In what is left, two neighbours belong to one run only when they are 1 day apart. So `diff().dt.days != 1` marks the start of each run and `cumsum` numbers the runs. Group by that number for the size and first day. `idxmax` returns the first largest, which is the earlier run.

## Writing The Solution

Read the input, call `missing_days`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k + d) and the extra space is O(k + d).

Common mistake: checking only `isna` on the rows. Days that were never written have no row to check.

**To see what is absent, first build what should be there.**
