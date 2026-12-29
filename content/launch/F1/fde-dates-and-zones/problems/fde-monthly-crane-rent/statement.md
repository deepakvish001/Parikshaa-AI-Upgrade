Make the monthly bills of a rental contract whose months begin on the day of the contract.

A builder took a crane from 30 January. He sent back his March bill, because it began on the 28th and not on the 30th.

**Write `rent_bills(start, last, rates)`.** `start` and `last` are the first and the last rented day. `rates` is a list of dicts `from` (a date) and `paise` (for a whole month), in no special order. Dates are texts like `2026-01-30`.

1. The first month begins on `start`, every later one another calendar month after `start`, and each ends on the day before the next begins.
   - If `start` is the last day of its month, every month begins on the last day of a month: 30 April, 31 May, 30 June.
   - Otherwise each begins on the day number of `start`, or on the last day where a month is too short: 30 January, 28 February, 30 March.
2. A month costs the rate with the latest `from` that is not after the **first day of that month**.
3. If `last` cuts a month short, that month costs `paise * days / length`: `days` is the number of rented days, `last` included, and `length` the days the whole month would have had. Round to whole paise; exactly half goes up.

**Return a list with one dict for each month, in order:** `from`, `to` (the last rented day of that month) and `paise`.
