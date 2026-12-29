For each question, add up the running maximum of the loads from day `l` to day `r`, never going below `f`.

`a_i` is the highest load on day `i`. A bill starting on day `l` charges each day `i` from `l` on the **highest load seen from day `l` to day `i`**. No day is charged less than `f`.

So day `i` costs `max(f, a_l, a_{l+1}, …, a_i)`.

**For each question `l, r, f`, return the total cost of the days `l` to `r`.** Questions are independent.

Write the function `demandBills(a, ls, rs, fs)` (in Python and C: `demand_bills`) that returns one total for each question.
