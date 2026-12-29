`n` requests reach a pay counter in a fixed order. A positive number is cash put in, a negative number is cash taken out, and zero changes nothing. **Find the smallest opening cash that is enough.**

- The cash in the drawer must **never go below 0** after any request.
- You may **refuse at most one withdrawal** (one negative request). A refused request changes nothing.
- You choose it knowing the whole list. You cannot refuse a deposit or change the order.

Write the function `openingCash(a)` (in Python and C: `opening_cash`) that returns this amount.
