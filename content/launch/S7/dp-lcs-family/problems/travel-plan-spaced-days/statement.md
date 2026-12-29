Count the ways to match a plan to days of a calendar when the gap between chosen days is limited.

Day `i` of the calendar offers one kind of ticket, written as a letter in the string `s`. The plan `t` is the order of tickets you want to use. You pick one day for each letter of the plan.

- The days must go forward, and the ticket on each day must match the plan.
- **The next chosen day must be at least `lo` and at most `hi` days after the previous one.**

Two ways are different if at least one chosen day differs.

**Return the number of ways, modulo `1000000007`.**

Write the function `tripWays(s, t, lo, hi)` (in Python and C: `trip_ways`).
