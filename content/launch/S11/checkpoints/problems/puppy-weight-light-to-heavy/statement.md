For each query `(l, r)`, count the clean stretches that lie completely inside days `l` to `r`.

- A puppy was weighed once a day for `n` days; on day `i` its weight was `w_i`.
- Days `i` to `j` (with `i ≤ j`) form a **clean stretch** if **no day in it is lighter than day `i`** and **no day in it is heavier than day `j`**.
- Equal weights are allowed, and a single day is always a clean stretch.
- There are `q` queries. Count the pairs `(i, j)` with `l ≤ i ≤ j ≤ r` that are clean.

Write the function `countRecoveries(w, queries)` (in Python and C: `count_recoveries`). **Return the answers in the order of the queries.**
