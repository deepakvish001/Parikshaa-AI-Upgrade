## Problem

**Count the lines in each status at the end of every asked month, from a log of changes.**

## Understand The Problem

Counting the rows of a month answers another question: how often something changed. The buyer wants a state, and a state lasts until it is replaced, even through months without a row.

> **Note:** Fix the words "end of month" with the owner. Here it is midnight after the last day. If the old reports were printed at six in the evening, his numbers will differ from yours by the changes of that evening.

## Coming Up With The Solution

Follow L-1 of sample 1: live on 3 April, closed on 15 June. **Why this example?** It has nothing in May, and a count of May's rows would lose it. For the end of May, look at all rows before 1 June, and the newest is still the one from April: live.

The limit is a place to slip. The text `2027-01-31 18:40:00` is greater than `2027-01-31`, because it is longer. So `<= last day` loses everything after midnight of that day. "Before the first of the next month" has no such hole, and works for February too.

## Writing The Solution

Join months to rows below the limit, `ROW_NUMBER` for each month and line, keep number 1. A `LEFT JOIN` from `report_months` keeps empty months, and `COUNT` of a `CASE` gives 0 there.

[[code-tabs]]

## Testing / Reflection

Test a change at 23:59:59 and one at 00:00:00, two rows in one second, and a month before the first line. **Time complexity:** `O(M * N log N)` for `M` months and `N` rows. With many months, build periods instead.
