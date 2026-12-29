## Problem

**Count for each repair ticket the minutes inside the firm's working hours, and say whether the promise was kept.**

## Understand The Problem

The managers count days on the wall. The firm counts its own hours, and such reports like to leave out tickets that are still open. A percentage cannot settle this. A list can: anybody may take 1 ticket and check it with a calendar.

> **Note:** An open ticket is not neutral. If its minutes are already above the promise, it is missed today, not on the day somebody repairs it.

## Coming Up With The Solution

**Why this example?** Ticket 2 of sample 1 was reported on Friday at 16:00 and repaired on Monday at 12:00. On the wall that is 68 hours. In working time it is 120 minutes on Friday, 210 on Saturday, 0 on Sunday and 150 on Monday: 480, twice the promise of 240.

The steps:

1. List the days each ticket touches with a recursive CTE.
2. Join each day to its rows in `work_hours`; holidays drop out.
3. Cut each shift to the ticket: later start, earlier end. If the end is not after the start, nothing is left.
4. Sum the minutes, and bring back tickets with none.
5. Compare with the promise.

The times are text in one fixed form, so `MIN`, `MAX` and `>` sort them correctly without any conversion.

## Writing The Solution

Lunch needs no special rule: it is just the hole between 2 rows of the table.

[[code-tabs]]

The second approach builds the shifts once and joins on overlap. It is shorter for many tickets in the same weeks.

## Testing / Reflection

Test a Sunday-only ticket, exactly 240 minutes, a holiday and a report during lunch. **Time complexity:** `O(D)` for `D` ticket days in all, plus sorting.
