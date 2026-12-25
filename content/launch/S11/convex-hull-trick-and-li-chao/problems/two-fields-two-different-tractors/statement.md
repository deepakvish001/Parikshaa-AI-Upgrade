`n` tractors are for hire. Tractor `i` costs `fee[i] + rate[i] * h` rupees for a job of `h` hours.

A farmer has two fields that must be ploughed on the same morning. The first needs `a` hours and the second needs `b` hours. So he must hire **two different tractors**, one for each field. Two tractors with the same fee and rate are still two different tractors.

There are `q` farmers, each with their own `a` and `b`. Farmers do not affect each other: every tractor is free again for the next question.

**For each farmer, find the smallest total cost.**

Write the function `twoFields(n, q, fee, rate, a, b)` (in Python and C: `two_fields`) that returns the `q` answers.
