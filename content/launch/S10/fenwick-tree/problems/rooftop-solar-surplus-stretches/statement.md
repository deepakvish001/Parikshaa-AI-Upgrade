Count the good periods of days in a solar meter log.

- For each of `n` days there is a number `b[i]`: units sent to the grid minus units taken. It can be negative.
- A period is a block of neighbouring days. It is **good** if it has **at least `L` days** and its sum is **strictly positive**.

**Count the good periods.** Periods differ if their first or last day differs. Write the function `surplusStretches(n, L, balance)` (in Python and C: `surplus_stretches`) that returns the count.
