## Problem

**Compare the part of this week that is over with the same weekdays of the week before, for every gym.**

## Understand The Problem

The tile was not wrong in its counting. It compared 2 days with 7 days. Such a tile shows a crash on each Wednesday and a miracle on each Sunday, and after a month nobody trusts it.

There are 2 unfinished things here: the week, and the day of the export itself.

> **Note:** Ask of every report: until when does its data go? Then print that on the report. Here `days` does it.

## Coming Up With The Solution

**Why this example?** Sample 1 was copied on Wednesday 24 June. The last full day is Tuesday 23 June, and its Monday is 22 June. Moving both dates back by 7 days gives 15 and 16 June, exactly the same weekdays. Baner is up, 3 against 2, though the old tile would have said 3 against 5.

A visit is a member on a day, so we first take `DISTINCT` gym, member and day. All 3 counts then use the same clean list.

The Monday needs care. `'weekday 0', '-6 days'` is right for all 7 weekdays. `'weekday 1', '-7 days'` looks right, but it goes one week too far when the day is itself a Monday.

## Writing The Solution

The LEFT JOIN starts from `gyms`, so a gym that was closed still has its row, with zeros.

[[code-tabs]]

## Testing / Reflection

Test exports on Monday, Tuesday and Sunday, and a week over New Year. **Time complexity:** `O(S log S)` for the distinct list of `S` swipes, then one pass.
