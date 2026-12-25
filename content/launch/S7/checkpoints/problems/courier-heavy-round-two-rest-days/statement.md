A courier plans `n` days. Each day he does **at most one** round:

- the **letter round**, which pays `light[i]` rupees and may be done on any day; or
- the **parcel round**, which pays `heavy[i]` rupees but may be done on day `i` only if he did **no round at all** on the two days before it.

Days before day 1 count as free, so the parcel round is allowed on day 1, and on day 2 if day 1 was free. He may also rest on any day.

**Find the largest total pay.**

Write the function `bestPay(light, heavy)` (in Python and C: `best_pay`) that returns this total.
