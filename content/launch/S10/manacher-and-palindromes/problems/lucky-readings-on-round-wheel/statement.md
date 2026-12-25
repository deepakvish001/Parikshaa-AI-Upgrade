At the Diwali fair, a lottery wheel has `n` boxes in a circle, each with one digit. The digits, read clockwise from box `1`, form the string `s`; after box `n` comes box `1` again.

A **reading** is chosen by a start box and a length `k` with `1 ≤ k ≤ n`: it is the `k` digits read clockwise from the start box. A reading is **lucky** if it is the same forwards and backwards.

**Count the lucky readings.** Two readings are different if their start box or their length differs, even when the digits are the same. No reading goes round more than once.

Write the function `wheelReadings(s)` (in Python and C: `wheel_readings`) that returns the count.
