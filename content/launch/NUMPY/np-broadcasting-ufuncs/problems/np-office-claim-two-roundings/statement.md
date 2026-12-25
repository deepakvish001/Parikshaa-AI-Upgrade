`m` office workers have `n` bills each. `paise[i, j]` is bill `j` of worker `i` **in paise** (100 paise make 1 rupee). A negative bill is a refund. Two desks turn each worker's bills into whole rupees, each in its own way.

- **HR** rounds **every bill** to the nearest rupee and then adds. Exactly half a rupee goes to the **larger** number: `2.5` becomes `3`, and `-2.5` becomes `-2`.
- **The bank** adds the bills first and rounds **only the total**. Exactly half a rupee goes to the **even** number: `2.5` becomes `2`, `3.5` becomes `4`.

**Write the function `claim_totals(paise)` that returns two arrays `(hr, bank)`**, each of shape `(m,)` with an integer dtype. `paise` has shape `(m, n)` and dtype `int64`. Do not change it.
