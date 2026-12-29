A bakery chain watches one number closely: how much a customer spends on one bill. Your screen shows it for each branch and for the whole chain, from the daily rows that the branches send.

**What the customer saw.** "Your screen says the chain's average bill this month is Rs 640. My accountant takes all the money, divides it by all the bills, and gets Rs 212. We checked: every row on your side is the same as on ours." The airport kiosk, where people buy gift boxes, makes eleven bills a day. The station shop makes nine hundred.

**`average_bill(days)` should** work like this. Each element of `days` is one branch on one day: a dict with `branch`, `bills` (how many bills it made) and `paise` (all the money on them).

- The average bill of any group of rows is **all its money divided by all its bills**, to the nearest paisa, a half goes up.
- A group without a single bill has no average: `None`. A closed day has `bills` 0 and `paise` 0.
- Return a dict with `branches`, a dict from each branch in `days` to its average over all its days, and `chain`, the average over all rows.

`half_up(x, d)` divides and rounds, and is right.

The program runs. **Find what is wrong and repair `average_bill`.** You may change or drop `mean` too.
