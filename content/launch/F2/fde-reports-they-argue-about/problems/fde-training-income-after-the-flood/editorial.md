## Problem

**Give every gym a line for every month, so that "the month before" really is the month before.**

## Understand The Problem

₹46,000 against ₹50,000 is -8%. The 50,000 is Kothrud's income of February. March had no receipts, so after `GROUP BY` it has no row, and `LAG` took the row above: February.

The error is quiet. No message, no NULL, just a number that looks normal. Only the person who stood in the water could notice it.

> **Note:** `GROUP BY` makes groups only from rows that are there. A day, month or gym with nothing in it must come from somewhere else, usually a calendar.

## Coming Up With The Solution

**Why this example?** Sample 1 has Kothrud with an empty March and Baner with 6 full months. The old query is right for Baner, which is why the slide passed for so long.

The steps:

1. Make the 6 months.
2. Join them to the gyms, from each opening month on.
3. LEFT JOIN the paid receipts and turn an empty sum into 0.
4. Now `LAG` is safe.
5. Print a percentage only if the base is above 0. "From 0 to 46,000" has none.

## Writing The Solution

The condition on `status` belongs to `ON`. In `WHERE`, a month with only cancelled receipts would be removed after the join.

[[code-tabs]]

## Testing / Reflection

Test a month where the whole chain sold nothing, a month with only cancelled receipts, a base below 0 and a gym that opens in July. **Time complexity:** `O(R log R)` for `R` receipts; the calendar has only 6 rows per gym.
