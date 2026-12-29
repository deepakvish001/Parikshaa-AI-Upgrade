A crane rental company bills long contracts by the month, and a month begins on the day of the contract, not on the 1st. A builder in Singapore took a crane from 30 January. He sends back your invoice for March: "My month begins on the 30th. Since February you begin it on the 28th!" The accountant gives you the rules of the paper contract.

**When a month begins.** The first month begins on `start`. Every later one begins one more calendar month after `start`:

- If `start` is the last day of its month, every month of the contract begins on the last day of a month: 30 April, 31 May, 30 June.
- Otherwise it begins on the same day number as `start`; where a month is too short for that, on its last day: 30 January, 28 February, 30 March.

A month of the contract ends on the day before the next one begins.

**What it costs.** `rates` is a list of dicts `from` (a date) and `paise` (for a whole month), in no special order. A month costs the rate with the latest `from` that is not after the **first day of that month**; a new rate never changes a month that has begun.

**The end.** `last` is the last day on which the crane is rented. If it cuts a month short, that month costs `paise * days / length`, where `days` counts the rented days, the last one too, and `length` is the number of days the whole month would have had. Round to whole paise; exactly half goes up.

**Write `rent_bills(start, last, rates)`.** All dates are texts like `2026-01-30`. Return one dict for each month, in order: `from`, `to` (the last rented day of that month) and `paise`.
