Baldev owns one combine harvester. `n` farmers want their fields cut. Field `i` takes `days[i]` full days, must be finished by the end of day `due[i]`, and pays `pay[i]` rupees. A field that would finish later pays nothing, so Baldev refuses it.

He starts on day `1`. He cuts one field at a time and finishes it without a break. **He may choose which fields to take and in what order. Find the most money he can earn.**

Write the function `bestPay(n, days, due, pay)` (in Python and C: `best_pay`) that returns it.
