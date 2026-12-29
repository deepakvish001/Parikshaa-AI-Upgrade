Find the most money from `n` days of exam duty.

- On day `i` a morning slot pays `m[i]` rupees and an evening slot pays `e[i]` rupees.
- Each day take the morning slot, the evening slot, or no duty. Never both.
- **After an evening slot, the morning slot of the very next day cannot be taken.** The next evening, or rest, is allowed.

**Return the largest total.**

Write the function `bestPay(m, e)` (in Python and C: `best_pay`) that returns this amount.
