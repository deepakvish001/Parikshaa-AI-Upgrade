`n` students have roll numbers `1` to `n`, and student `i` owes `fines[i]` rupees. With a **ceiling** `C`, a whole number of rupees, student `i` pays `min(fines[i], C)`. For each question `(l, r, T)`, about roll numbers `l` to `r` only, **find the smallest ceiling `C ≥ 0` with which these students together pay at least `T` rupees.**

- If they pay less than `T` even with no ceiling at all, the answer is `-1`.
- The questions do not change any fine.

Write the function `fineCeilings(fines, asks)` (in Python and C: `fine_ceilings`) that returns the answers in order.
