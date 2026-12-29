Accept tunnel bookings so that the total pay is as large as possible. Only one convoy can be inside at a time.

- There are `n` bookings. Booking `i` uses the tunnel from minute `start[i]` to `end[i]`, in direction `way[i]` (`0` uphill, `1` downhill), and pays `pay[i]` rupees.
- You accept or refuse each as it is.
- If the next accepted convoy goes the **same direction**, it may start at the minute the previous one ends, or later.
- If it goes the **other direction**, it may start only `gap` or more minutes after the previous one ends.

**Find the largest total pay.**

Write the function `bestPay(n, gap, start, end, pay, way)` (in Python and C: `best_pay`).
