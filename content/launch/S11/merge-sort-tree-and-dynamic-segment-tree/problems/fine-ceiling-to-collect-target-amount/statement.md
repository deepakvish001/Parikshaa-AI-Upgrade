A university library has `n` students, numbered by roll number `1` to `n`. Student `i` owes a fine of `fines[i]` rupees.

The library committee may fix a **ceiling** `C`, a whole number of rupees. Then each student pays the smaller of the fine and `C`: student `i` pays `min(fines[i], C)`.

The committee asks many questions. Each question `(l, r, T)` looks only at the students with roll numbers `l` to `r`: **what is the smallest ceiling `C ≥ 0` with which these students together pay at least `T` rupees?** If they pay less than `T` even with no ceiling at all, the answer is `-1`.

The questions do not change any fine.

Write the function `fineCeilings(fines, asks)` (in Python and C: `fine_ceilings`) that returns the answers in order.
