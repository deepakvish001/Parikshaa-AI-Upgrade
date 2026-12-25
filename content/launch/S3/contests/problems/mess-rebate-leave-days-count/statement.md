The hostel mess gives money back for long leaves. A student's month is written as a string, one letter a day:

- `P`: the student ate in the mess,
- `A`: the student was absent,
- `H`: the mess was closed for a holiday.

A **leave** is a group of absent days with no `P` between them. Holidays do not break a leave, but they also do not count as days of it. A leave earns rebate only if it has **at least `k`** absent days, and then **all** its absent days are paid back.

**Find the total number of days that earn rebate.**

Write the function `rebateDays(days, k)` (in Python and C: `rebate_days`) that returns the number.
