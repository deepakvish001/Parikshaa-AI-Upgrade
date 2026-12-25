Ravi has a travel budget and a calendar of cheap tickets. Day `i` of the calendar offers one kind of ticket, written as a letter in the string `s` (for example `b` for bus, `t` for train). Ravi's plan `t` is the order of tickets he wants to use. He picks one day for each letter of the plan. The days must go forward, the ticket on each day must match the plan, and **the next chosen day must be at least `lo` and at most `hi` days after the previous one**.

**Count the ways to pick the days.** Two ways are different if at least one chosen day differs. Print the count modulo `1000000007`.

Write the function `tripWays(s, t, lo, hi)` (in Python and C: `trip_ways`).
