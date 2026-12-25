A district has `n` radio stations, numbered `1` to `n`. A **wiring plan** uses exactly `n - 1` cables. Each cable joins two stations, and every station can reach every other station through the cables. Two plans are different if some pair of stations is joined by a cable in one plan and not in the other.

A station with `d` cables needs a switchboard that costs `price[d]` rupees. The bill of a plan is the sum of the switchboard costs of all `n` stations.

The engineer wants to study every possible plan. **Find the sum of the bills of all different wiring plans, modulo `1000000007`.**

Write the function `totalBill(n, price)` (in Python and C: `total_bill`) that returns this sum.
