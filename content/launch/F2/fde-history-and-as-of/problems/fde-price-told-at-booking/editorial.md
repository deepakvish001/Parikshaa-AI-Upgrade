## Problem

**For every booking, find the price that was valid on the day of the call.**

## Understand The Problem

Two dates sit on a booking, and the billing team has been using the wrong one. The promise was made on `booked_on`; `fitted_on` has nothing to do with it.

> **Note:** Ask the customer what the end date means. Here `valid_to` is the last day **with** the price. In another system it may be the first day without it, and the same query would be wrong by one day.

## Coming Up With The Solution

Take HOME100: 799 from 1 January to 30 June, then 899 with no end. A booking on 24 June, fitted on 3 July. **Why this example?** The two dates lie on different sides of the change, so a wrong date shows at once.

A price row fits when it began on or before the day, and has not ended before it. "Has not ended" has three forms: the end is NULL, the end is `''`, or the end is on or after the day. An empty text is not NULL, and it sorts before every date, so `valid_to >= booked_on` quietly says no.

## Writing The Solution

Join by plan and period with a `LEFT JOIN`. Since the periods of a plan never overlap, one booking meets at most one row.

[[code-tabs]]

## Testing / Reflection

Try a booking on the first day, on the last day, in a hole between two prices, and for a plan that is not in the list. Count the rows: there must be as many as bookings. **Time complexity:** `O(B * P)` for `B` bookings and `P` prices of a plan, less with an index on the plan and the first day.
