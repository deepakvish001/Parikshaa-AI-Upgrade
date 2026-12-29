You fix one number `x`, the plates to cook, and use it for `n` days; on day `i` exactly `d[i]` students come.

- Every student on day `i` who gets no plate costs `s[i]` rupees.
- Every plate left over on day `i` costs `w[i]` rupees.
- There is also a one-time charge of `r · x · x` rupees.

The **total cost** is this charge plus the costs of all days. **Find the whole number `x ≥ 0` with the smallest total cost, and that cost.** If several `x` share it, take the smallest `x`.

Write the function `bestPlates(n, r, d, s, w)` (in Python and C: `best_plates`) that returns `x` and the cost.
