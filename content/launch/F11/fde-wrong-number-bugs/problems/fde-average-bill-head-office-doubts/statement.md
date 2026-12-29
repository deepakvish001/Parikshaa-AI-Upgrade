Find and repair the bug in `average_bill`, which shows a wrong average bill for a whole bakery chain.

**What the customer saw.** "Your screen says Rs 640. My accountant divides all the money by all the bills and gets Rs 212. Yet every row of yours is the same as ours." The airport kiosk makes eleven bills a day, the station shop nine hundred.

**`average_bill(days)` should** work like this. Each element of `days` is one branch on one day: a dict with `branch`, `bills` (how many) and `paise` (all the money on them).

- The average of any group of rows is **all its money divided by all its bills**, to the nearest paisa, a half goes up.
- A group without a bill has the average `None`. A closed day has `bills` 0 and `paise` 0.

**Return a dict** with `branches`, a dict from each branch in `days` to its average over all its days, and `chain`, the average over all rows.

`half_up(x, d)` divides and rounds, and is right. You may change or drop `mean` too.
