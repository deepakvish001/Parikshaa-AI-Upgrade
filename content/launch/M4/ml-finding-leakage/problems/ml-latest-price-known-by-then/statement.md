For every bill, find the buying price of its item **that was already typed into the computer** on the bill's day.

Each price row has two days: `start`, the day from which the price is true, and `typed`, the day the clerk entered it. `typed` is never before `start`. So for a bill of an item on day $T$:

1. look at the rows of **that item** with $\text{typed} \le T$ (the same day counts);
2. of these, take the row with the largest `start`; if several have it, the largest `typed`; if several are still left, the one that comes last in the table;
3. if there is no such row, the answer is the number `default`.

**Write `known_prices(item, start, typed, price, bill_item, bill_day, default)`.** The first four are 1-D integer arrays of length `n`, in no special order. `bill_item` and `bill_day` are 1-D integer arrays of length `q`, and `default` is a whole number. **Return an array** of length `q` with the price for each bill, in the order of the bills.

Item numbers are names, not positions. There may be 20000 rows and 20000 bills, so reading the whole table again for every bill takes too long. Do not change the inputs.
