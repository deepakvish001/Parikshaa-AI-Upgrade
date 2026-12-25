The hostel mess keeps one letter for every day of your semester:

- `E`: you ate in the mess.
- `S`: you skipped the mess.
- `H`: the mess was shut for a holiday.

A **break** is a stretch of days between two `E` days (or before the first `E`, or after the last one). A holiday does not end a break, and it is not a skipped day. If a break has **at least `k` skipped days**, the mess refunds every skipped day of that break. Otherwise it refunds nothing for that break.

**Find the total number of days the mess refunds.**

Write the function `rebateDays(k, register)` (in Python and C: `rebate_days`) that returns this number.
