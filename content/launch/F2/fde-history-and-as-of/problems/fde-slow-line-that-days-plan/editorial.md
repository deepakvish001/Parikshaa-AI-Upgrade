## Problem

**Find the plan of each line on the day of its test, and judge the speed by that plan.**

## Understand The Problem

The system remembers only today, plus what changed. That is how many real systems look: the history has to be worked out by walking back from the present.

> **Note:** Before you trust such a log, ask when it began and whether opening a line writes a row. Here it does not, and so two kinds of lines find no change before the test.

## Coming Up With The Solution

Take L-1, on HOME40 until 10 January, then on HOME100, and on GAMER from 1 June. Test it on 5 January, 14 February and 20 July. **Why this example?** It has a day before the first change, one in the middle and one after the last.

Looking back, 5 January finds nothing, and falling back to today's plan would say GAMER. Looking **forward** is simpler. The next change after 5 January has `old_plan` HOME40. The next one after 14 February has HOME100. After 20 July there is none, so nothing has changed since, and today's plan is right. One rule covers all three, and lines that never changed too.

## Writing The Solution

A subquery takes the first later change by day and `change_id`; `COALESCE` falls back to `lines`. Compare `mbps * 100` with `promised_mbps * 80`, so that no division cuts off a part.

[[code-tabs]]

## Testing / Reflection

Test the day of a change, two changes on one day, and a plan of 12 Mbps, where 80% is 9.6. **Time complexity:** `O(T * C)` for `T` tests and `C` changes; an index on line and day makes it nearly `O(T log C)`.
