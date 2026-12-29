Find and repair the bug in `close_day`, which compares what each bill of a bakery came to with what was paid on it.

**What the customer saw.** "The list of open bills should hold two or three. Today it holds forty, and most say `short: 0`. And the three sums at the top are now and then a paisa away from the bank's."

**`close_day(bills)` should** work like this. Each bill has `no`, `lines` and `paid`. All numbers come as **text**.

- `rate` and `amount` are rupees with at most 2 decimals, perhaps with a comma after the thousands: `"1,250.50"`, `"40"`. An `amount` with a minus sign is money handed back.
- `qty` has at most 3 decimals: `"3"`, `"0.250"`.
- A line comes to `qty` times `rate`, **to the nearest paisa, a half goes up**. The bill's due is the sum of its lines.
- If a bill has payments and **all of them are `cash`**, its due is then taken to the nearest whole rupee, a half goes up. A bill without a payment is not rounded.
- A bill is open when what was paid is not exactly its due, even by one paisa.

**Return a dict** in whole paise: `due`, the sum of all dues; `paid`, the sum of all payments; `by`, a dict from each way of paying to its sum; and `open`, the open bills in their order, each `{"no": ..., "short": due - paid}`. `short` is below zero when too much was paid.

You may change `money` and `close_day`, and import from the standard library.
