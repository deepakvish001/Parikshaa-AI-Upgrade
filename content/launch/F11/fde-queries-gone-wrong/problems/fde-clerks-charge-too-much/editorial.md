## Problem

**Work out the fines as the notice says: a started week costs as much as a full one.**

## Understand The Problem

Every branch took more than the computer says. If 14 branches cheat in the same way, suspect the computer.

`days / 7` divides 2 whole numbers. SQLite then drops the rest, and so do PostgreSQL and many others. 4 days become 0 weeks, 13 days become 1. The query gives a week away for free, except for books that are exactly 7, 14 or 21 days late. The clerks, who read the notice, were right.

> **Note:** Somebody was accused in writing because of 1 division sign. When a report puts blame on people, check the report by hand on 3 rows first.

## Coming Up With The Solution

**Why this example?** Sample 1 has books that are 4, 6 and 13 days late, so each loses a week. RIVER's second book hits the limit of its price, and there both ways agree.

We need to round **up**. Adding 6 before the division does it: 1 becomes 7 and gives 1, 7 becomes 13 and still gives 1, 8 becomes 14 and gives 2.

Why not `days / 7 + 1`? It is right for 4 and 13, and wrong for 7. Why not `ROUND(days / 7.0)`? 3 days late would cost nothing.

Round each book, then add. If you add the days of a branch first, the started weeks melt into each other, and so do the 2 rates and the limits.

## Writing The Solution

In `CASE WHEN fine_ps > price_ps`, a NULL price is not true, so `ELSE` keeps the full fine. That is what the notice wants.

[[code-tabs]]

## Testing / Reflection

Test 1, 7, 8 and 14 days, a missing price, and a fine that is exactly the price.

**Time complexity:** `O(N log N)` for `N` returns.

**The first message goes to head office, and the second to Meenakshi's clerks: "You were right."**
