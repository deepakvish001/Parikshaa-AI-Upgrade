At a village fair, stalls hand in receipts: the stall, the day number and the money. A stall may hand in many receipts on one day, or none. The committee wants a full register with **a line for every stall on every day**.

**Write `full_register(receipts)`.** `receipts` is a DataFrame with the columns `stall`, `day` and `money`. Return a **Series** of totals with a two-level index `(stall, day)`, sorted by stall name and then by day number.

The stalls are those that have a receipt. The days are all day numbers that appear in **any** receipt. A stall with no receipt on such a day has the total `0`.
