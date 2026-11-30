Worked examples 1 to 4 are in the sections on operations, bounds, multiset and ranges. The 5th puts the ideas together.

**Worked example 5: the closest earlier price.** A shop notes 1 price a day. For each day, find the earlier price closest to today's, and at the end the smallest gap. Checking every earlier day is O(n²). In a sorted set of earlier prices only 2 candidates matter: the smallest one ≥ today's (`lower_bound`, `ceiling`) and the largest one below it (1 step back, `lower`). Any other price is farther away. Each day is O(log n), so n days cost O(n log n).

| Day | Price | Earlier prices | Below, above | Closest, gap |
|---|---|---|---|---|
| 3 | 35 | 20 50 | 20, 50 | 20, 15 (a tie: keep the lower) |
| 5 | 40 | 20 35 50 80 | 35, 50 | 35, 5 |
| 6 | 36 | 20 35 40 50 80 | 35, 40 | 35, 1 |

Insert today's price **after** the query, or each day matches itself with gap 0.
