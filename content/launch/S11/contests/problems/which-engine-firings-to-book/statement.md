A test centre plans the next `T` days. It has received `n` offers. Offer `j` wants one test stand on every day from `l_j` to `r_j`, and brings a profit `v_j`. A profit may be negative: such a job loses money. Each offer is either accepted whole or refused.

On day `d`, the number of accepted offers running must be **at least `lo_d`**, so that the crews stay certified, and **at most `hi_d`**, because only that many stands work that day.

**Choose offers that respect every day's limits and make the total profit as large as possible.** The total may be negative. If no choice respects the limits, report that.

Write the function `bestIncome(lo, hi, offers)` (in Python and C: `best_income`). Each offer is `(l, r, v)`. If no choice works, return `None` in Python, `false` as the first part of the pair in C++, `Long.MIN_VALUE` in Java, `0` as the return value in C and `null` in JavaScript.
