A veterinary clinic weighed a rescued puppy once a day for `n` days. On day `i` its weight was `w_i`.

The vet calls the days from `i` to `j` (with `i ≤ j`) a **clean stretch** if **no day in it is lighter than day `i`**, and **no day in it is heavier than day `j`**. Equal weights are allowed, and a single day is always a clean stretch.

The vet asks `q` questions. Each question gives two days `l` and `r`.

**For every question, count the clean stretches that lie completely inside the days `l` to `r`**, that is, the pairs `(i, j)` with `l ≤ i ≤ j ≤ r`.

Write the function `countRecoveries(w, queries)` (in Python and C: `count_recoveries`) that returns the answers in the order of the questions.
