## Problem

**From a long list of wrong balances, find the few days on which the mistake was made.**

## Understand The Problem

A balance remembers everything. If the bank took 10000 as a fee on the 3rd and nobody entered it, the book is wrong on the 3rd, the 4th, the 5th, and so on. 19 rows, 1 cause. The bookkeeper needs causes.

> **Note:** When a report has too many rows, first ask whether each row is news or only an echo of an older one.

## Coming Up With The Solution

**The gap is the balance of all mistakes so far, so a new mistake is a change of the gap.** We compare each day's gap with the gap before.

Say there is a gap of -90300 on Saturday, no bank row on Sunday, and the same gap on Monday. **Why this example?** Nothing new happened. But a join to "yesterday" by date finds no row on Monday and reports the old gap again. "The day before" must mean the row before, and that is what `LAG` gives.

Entries written on Sunday must not get lost either. `entry_dt <= day` picks them up on Monday without any special case.

## Writing The Solution

The agency's CTE is right and stays. We add the gap and `LAG` with 0 as its default. The second tab puts entries and bank days on one time line, which is faster for long lists.

[[code-tabs]]

## Testing / Reflection

In the sample the gaps are 0, -10000, -10000, -10000, 0. They change on 2 days.

**Time complexity:** `O(P · C)` for `P` bank days and `C` entries with the subquery; `O((P + C) log(P + C))` for the time line.

**Common mistakes:** `LAG` without a default, which hides a wrong opening balance; yesterday by date; and entries joined on the same day only.
