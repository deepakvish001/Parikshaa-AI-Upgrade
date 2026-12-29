## Problem

**Give every live van one line, with its latest sighting or with nothing.**

## Understand The Problem

Latest has to mean one row, even when 2 rows share the latest time. A rule that stops at the time leaves the choice to luck, and then the screen changes from one refresh to the next.

> **Note:** Ask who wins a tie; do not decide it alone. Here Bhaskar trusts the booth, because GPS can be some kilometres off.

## Coming Up With The Solution

V14 was seen at 07:15:00 by a booth (row 1) and by GPS (row 2). V20 was seen at 08:00:00 (row 3), and a late GPS row for 06:20:00 came after it (row 4). V31 was never seen. **Why this example?** It has the tie, the late row and the van without a row.

Order V14 by time: both rows are equal. The booth comes first, so row 1 wins. Order V20 by time: row 3 wins although row 4 has the larger `row_id`. V31 has nothing to rank, so only the `LEFT JOIN` from the list of vans can keep it.

## Writing The Solution

The window ranks inside each van with all 3 parts of the rule. The condition `r.rn = 1` belongs in the `ON`: in the `WHERE` it would remove V31, whose `rn` is NULL.

[[code-tabs]]

## Testing / Reflection

The proof is a count: the result has as many rows as there are live vans, every time. Check also a van whose latest place is NULL, which stays NULL. **Time complexity:** `O(n log n)` to sort `n` sightings.
