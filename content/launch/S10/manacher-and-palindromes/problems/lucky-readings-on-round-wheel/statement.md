Count the palindromes that can be read clockwise from a circle of `n` digits.

The digits, read clockwise from box `1`, form the string `s`; after box `n` comes box `1` again.

A **reading** is a start box and a length `k` with `1 ≤ k ≤ n`: the `k` digits read clockwise from the start box. It is **lucky** if it is the same forwards and backwards.

**Return the number of lucky readings.** Two readings are different if their start box or length differs, even when the digits are the same. No reading goes round more than once.

Write the function `wheelReadings(s)` (in Python and C: `wheel_readings`).
