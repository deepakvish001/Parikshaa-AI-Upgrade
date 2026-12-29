## Problem

**Find the plazas and days whose mailed report differs from the same report today, with both pairs of numbers.**

## Understand The Problem

There are 2 clocks here. `crossed_at` says when the van crossed, `recv_at` says when you learned of it. The mailed report was right for what was known at 6 in the morning. So the task is to know again only what you knew then.

> **Note:** This is the answer Imran needs. Nobody lied and nobody changed anything; the data grew, and you can show where.

## Coming Up With The Solution

Take b2: version 1 says 10 March, 23:58, and came at once. Version 2 says 11 March, 00:03, and came on 13 March. **Why this example?** One correction changes 2 days, and neither report was wrong when it was mailed.

For the report of 10 March the cut is 11 March, 06:00. Only version 1 is before it, so b2 was counted on the 10th. For the report of 11 March the cut is 12 March, 06:00. Version 1 is still the latest known, and it is not on the 11th: not counted. Now version 2 is the truth: b2 leaves the 10th and joins the 11th.

If you choose the last version first and look at the clock after, version 2 is too late for both days, and b2 vanishes from a report that really had it.

## Writing The Solution

`then_known` cuts by day and then ranks. `now_known` ranks everything. `VOID` is filtered after the ranking, because a cancelled version must first win against the older one. `UNION ALL` with zeros takes the place of a full join.

[[code-tabs]]

## Testing / Reflection

Check a row received at exactly 06:00:00, a plaza whose whole day came late, and a version 2 that came before version 1. **Time complexity:** the first query looks at `n` rows for each of `d` days, `O(d · n log n)`. For a big table use the second one with an index on `evt_id`.
