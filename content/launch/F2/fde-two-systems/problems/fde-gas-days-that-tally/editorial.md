## Problem

**Find the days on which 2 systems have the same total but not the same bills.**

## Understand The Problem

A total is a weak test. If one bill is 90300 too high and another 90300 too low, the day still tallies. The manager looks only at days that do not tally, so exactly these days are never seen.

> **Note:** Agree the level of comparison with the customer. Here it is "one bill on one day", because bills may be paid in parts.

## Coming Up With The Solution

Say bill C-1 is entered twice in the day book, and the bank has C-1 once and C-3 once, all for the same amount. **Why this example?** Both sides have 2 rows and equal totals. Even the count of rows agrees. Only bill by bill do we see 2 bad memos: C-1 is too high, C-3 is missing.

So group twice. First by day and bill, with one sum for each side. Then by day: compare the sums of the sums, and count the bills that differ. **Stacking the tables with `UNION ALL` gives a missing bill its 0 on the other side for free.**

## Writing The Solution

The second tab uses one signed column: billing plus, bank minus. A bad bill is then simply one whose sum is not 0.

[[code-tabs]]

## Testing / Reflection

In the sample 3 November has 320300 on both sides, and 2 bills with swapped amounts.

**Time complexity:** `O(N log N)` for `N` rows of both tables together, for the grouping.

**Common mistakes:** `UNION` in place of `UNION ALL`, which removes the double entry we are looking for; starting from one side only; and matching a bill without its day.
