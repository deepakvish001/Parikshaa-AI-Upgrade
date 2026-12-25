A factory has a ratchet tariff. `a_i` is its highest load on day `i`. If a bill starts on day `l`, then each day `i` from `l` on is charged the **highest load seen from day `l` to day `i`**. The charge never comes down.

The factory also signs a contracted demand `f`: no day is charged less than `f`.

So day `i` costs `max(f, a_l, a_{l+1}, …, a_i)`.

**For each question `l, r, f`, find the total cost of the days `l` to `r`.**

Questions are independent. Write the function `demandBills(a, ls, rs, fs)` (in Python and C: `demand_bills`) that returns one total for each question.
