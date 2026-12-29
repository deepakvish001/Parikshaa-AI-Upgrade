## Problem

**Turn a log of saved plans into periods with a first and a last day.**

## Understand The Problem

The log says when somebody pressed Save, not when something changed. So there are rows to throw away, rows to merge and rows (the stops) that only end something.

> **Note:** The order of the rules matters. Ask Kavita which one comes first, and write it down; two orders give two different sets of periods.

## Coming Up With The Solution

Take HOME40 on 1 January, a stop on 1 February, HOME40 again on 1 March. **Why this example?** The plan is the same on both sides, and only the stop tells that there are two periods.

First keep one row for each day. Then compare each row with the previous one, stops included: HOME40 against nothing, NULL against HOME40, HOME40 against NULL. All three differ, so all three are points where something begins. `IS NOT` is needed, since `<>` never says yes to NULL. The end of a period is the next point's day minus one: 31 January for the first, open for the second. Only now drop the stop. Drop it earlier, and the first period would run on through February.

## Writing The Solution

`ROW_NUMBER` for one row a day, `LAG` to find the points, `LEAD` for the end, each partitioned by line.

[[code-tabs]]

## Testing / Reflection

Test a plan changed and changed back on one day, two stops in a row, and a period that ends on 29 February. Then check that no two periods of a line overlap. **Time complexity:** `O(N log N)` for `N` rows, for the sorting.
