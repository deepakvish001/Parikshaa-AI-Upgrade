Choose a fuel for each of `n` days with the smallest total cost.

- Each day burn either **wood** or **coal**. On day `i`, wood costs `w[i]` rupees and coal costs `c[i]` rupees.
- If a day's fuel differs from the day before, pay `S` rupees extra. There is no such charge on day 1.
- Coal **may be burnt at most 2 days in a row**. Wood has no limit.

**Return the smallest total cost.**

Write the function `cheapestFire(S, w, c)` (in Python and C: `cheapest_fire`) that returns this cost.
