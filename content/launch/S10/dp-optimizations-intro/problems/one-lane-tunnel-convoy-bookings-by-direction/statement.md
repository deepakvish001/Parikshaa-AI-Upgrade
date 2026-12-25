A hill tunnel has one lane, so only one convoy can be inside at a time. There are `n` bookings. Booking `i` wants the tunnel from minute `start[i]` to minute `end[i]`, travels in direction `way[i]` (`0` uphill, `1` downhill) and pays `pay[i]` rupees. You accept or refuse each booking as it is.

- If the next accepted convoy goes in the **same direction**, it may start at the very minute the previous one ends, or later.
- If it goes in the **other direction**, the fumes must clear first: it may start only `gap` minutes or more after the previous one ends.

**Find the largest total pay of the accepted bookings.**

Write the function `bestPay(n, gap, start, end, pay, way)` (in Python and C: `best_pay`).
