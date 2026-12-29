Total the money of each stall for each day, with **a line for every stall on every day**.

**Write `full_register(receipts)`.** `receipts` is a DataFrame with the columns `stall`, `day` and `money`. A stall may have many receipts on one day, or none.

**Return a Series** of totals with a two-level index `(stall, day)`, sorted by stall name and then by day number.

The stalls are those that have a receipt. The days are all day numbers that appear in **any** receipt. A stall with no receipt on such a day has the total `0`.
