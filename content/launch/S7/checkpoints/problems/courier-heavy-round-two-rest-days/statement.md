Plan `n` days of courier rounds for the largest total pay.

Each day he does **at most one** round:

- the **letter round** pays `light[i]` rupees and may be done on any day;
- the **parcel round** pays `heavy[i]` rupees, but on day `i` only if he did **no round at all** on the two days before.

Days before day 1 count as free. So the parcel round is allowed on day 1, and on day 2 if day 1 was free. He may rest on any day.

**Return the largest total pay.**

Write the function `bestPay(light, heavy)` (in Python and C: `best_pay`) that returns this total.
