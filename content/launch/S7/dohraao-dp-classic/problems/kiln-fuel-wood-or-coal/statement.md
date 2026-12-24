Kallu runs a brick kiln that must burn every day for `n` days. Each day he burns either **wood** or **coal**. On day `i`, wood costs `w[i]` rupees and coal costs `c[i]` rupees.

Changing the fuel is work: if the fuel of a day differs from the fuel of the day before, he pays `S` rupees extra. There is no such charge on day 1. Coal also chokes the kiln's grate, so he **may burn coal at most 2 days in a row**. Wood has no limit.

**Find the smallest total cost of the `n` days.**

Write the function `cheapestFire(S, w, c)` (in Python and C: `cheapest_fire`) that returns this cost.
