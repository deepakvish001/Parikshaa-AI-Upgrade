Tractor `i` costs `fee[i] + rate[i] * h` rupees for a job of `h` hours.

A farmer has two fields to be ploughed the same morning, needing `a` and `b` hours, so they must hire **two different tractors**, one per field. Two tractors with the same fee and rate are still two different tractors.

There are `q` farmers, each with their own `a` and `b`. Farmers do not affect each other.

**For each farmer, find the smallest total cost.**

Write the function `twoFields(n, q, fee, rate, a, b)` (in Python and C: `two_fields`) that returns the `q` answers.
