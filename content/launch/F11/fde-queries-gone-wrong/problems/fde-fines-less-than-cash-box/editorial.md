## Problem

**Count every fine of the period, including those paid on its last day at any hour.**

## Understand The Problem

The report is never too high, only too low. So rows are lost, and always some of the same kind. List the lost receipts of 1 branch and you see it: all are of 30 November.

`BETWEEN '2026-11-01' AND '2026-11-30'` compares text. `'2026-11-30 17:42:10'` begins with the same 10 characters and then goes on, so it is **greater** than the upper end. The last day of the report ends at its first moment.

> **Note:** 1 day of 30 is about 3% of the money. An error of that size looks like a careless clerk, and people can blame each other for months.

## Coming Up With The Solution

**Why this example?** In sample 1, CIVIL has 2 receipts on the last day and loses both. RIVER has none on that day, so its line was always right.

The first idea is to add `' 23:59:59'` to the last day. Try it with a new counter: `T` sorts after a space, so `'2026-11-30T08:00:00'` is still outside.

Turn the question round. The period ends **before the next day begins**, and `< '2026-12-01'` is true for every form of 30 November. It is false for `'2026-12-01'` itself, which is why `<` is needed and not `<=`.

## Writing The Solution

The first tab uses the open end. The second cuts the time off and keeps `BETWEEN`; it is easy to read, but an index on `PAID_AT` can no longer help.

[[code-tabs]]

## Testing / Reflection

Try a receipt of the next day without a time, a report of 1 day, and 31 December.

**Time complexity:** `O(N log N)` for `N` receipts: one scan, then the grouping.

**Tell Farida which months were wrong too: all of them.** The old reports need to be run again, not only this one.
