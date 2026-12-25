Before the annual show, a drama troupe sends `n` costumes to `m` tailors for repair. Each costume needs exactly 1 hour, and only some tailors can repair it.

All tailors start at hour 0. A tailor repairs one costume at a time, and the troupe collects each costume the moment it is ready. So a tailor with 3 costumes finishes them at hours 1, 2 and 3.

You decide which tailor gets each costume and in what order. **Find the smallest possible sum of the finishing hours of all costumes. Also find the hour at which the last costume is ready in that plan.** Among plans with the smallest sum, take the smallest such hour.

Write the function `totalWaiting(n, m, can)` (in Python and C: `total_waiting`) that returns the sum and the last hour.
