A house has solar panels on its roof and a net meter. For each of `n` days the meter shows one number `b[i]`: the units sent to the grid minus the units taken from it. It can be negative.

The family wants to boast about good periods. A period is a block of neighbouring days. It is **good** if it has **at least `L` days** and the sum of its numbers is **strictly positive**.

**Count the good periods.** Two periods are different if their first day or last day differs. Write the function `surplusStretches(n, L, balance)` (in Python and C: `surplus_stretches`) that returns the count.
