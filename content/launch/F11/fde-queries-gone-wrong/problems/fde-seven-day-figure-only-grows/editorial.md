## Problem

**For each open day of each branch, count the late returns of the last 7 calendar days and find the busiest of them.**

## Understand The Problem

A figure for 7 days must be able to fall. One that never falls is a running total with a wrong name.

The window says `PARTITION BY br_cd ORDER BY day_on` and nothing about where to begin. Then the rule of SQL is: from the first row of the branch up to the current one. In the first week of January that **is** the last 7 days, so the report passed its test.

> **Note:** When you write `ORDER BY` in a window for a sum or a maximum, write the frame too. If you want everything from the start, say so; the next reader then knows that you meant it.

## Coming Up With The Solution

**Why this example?** In sample 1 CIVIL has 8 open days in a row. On the last one, 2 November must drop out of the sum **and** of the maximum.

There are 3 traps on the way:

1. `ROWS 6 PRECEDING` means 7 rows. With closed Sundays, that is 8 days. `RANGE` looks at the value: order by `julianday(day_on)`, a number, and 6 means 6 days.
2. The window must see the days before the period. If you cut the period out first, 1 November looks back on nothing. Window first, period after.
3. A day with only punctual books still needs its row, with 0. So the late books are counted in `CASE`, not chosen in `WHERE`.

## Writing The Solution

The first tab uses 1 named window for both columns. The second joins each day to its 7 days.

[[code-tabs]]

## Testing / Reflection

Test a branch that was closed for 2 weeks, and the first day of a period. And 1 quick check for any such report: does the figure ever go down?

**Time complexity:** `O(N log N)` for `N` returns with the window.

**Tell Thomas from which week the figure was wrong:** the second one. The clerk was sent by an old total all year.
