`n` orders stand in a fixed line, and order `i` has cloth of thickness `a[i]`. The line is cut into days: each day takes the **next** orders of the line, at least `L` and at most `R` of them. **Find the smallest total needle cost for all orders.**

- Each day needs one needle. It costs as many rupees as the **largest** thickness among the orders of that day.
- If the line cannot be cut into days of legal size, the answer is `-1`.

Write the function `minCharge(n, L, R, a)` (in Python and C: `min_charge`) that returns this number.
