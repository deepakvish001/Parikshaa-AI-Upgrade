**Write the function `claim_totals(paise)` that returns two arrays `(hr, bank)`**, each of shape `(m,)` with an integer dtype, in rupees. `paise[i, j]` is bill `j` of worker `i` **in paise** (100 paise make 1 rupee); a negative bill is a refund.

- **HR** rounds **every bill** to the nearest rupee and then adds. Exactly half a rupee goes to the **larger** number: `2.5` becomes `3`, and `-2.5` becomes `-2`.
- **The bank** adds the bills first and rounds **only the total**. Exactly half a rupee goes to the **even** number: `2.5` becomes `2`, `3.5` becomes `4`.

`paise` has shape `(m, n)` and dtype `int64`. Do not change it.
