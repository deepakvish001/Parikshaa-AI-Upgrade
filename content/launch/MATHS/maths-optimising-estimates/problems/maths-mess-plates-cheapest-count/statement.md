A mess manager must fix one number `x`, the plates to cook, and use it for `n` days. He knows that on day `i` exactly `d[i]` students will come.

On day `i`:
- every student who gets no plate costs `s[i]` rupees (bought from outside),
- every plate left over costs `w[i]` rupees (thrown away).

The big stove also has a one-time charge of `r · x · x` rupees for the whole period.

The **total cost** is the stove charge plus the costs of all days. **Find the whole number `x ≥ 0` with the smallest total cost, and that cost.** If several `x` share the smallest cost, take the smallest `x`.

Write the function `bestPlates(n, r, d, s, w)` (in Python and C: `best_plates`) that returns `x` and the cost.
