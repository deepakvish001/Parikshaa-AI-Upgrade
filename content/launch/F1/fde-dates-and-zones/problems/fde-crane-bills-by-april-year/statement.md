Count and add up bills for each quarter of a financial year that runs from 1 April to 31 March.

A crane rental company sends its list of bills. Your dashboard shows the January bills in Q1; for its accountant that is Q4.

- `Q1`: April to June, `Q2`: July to September, `Q3`: October to December.
- `Q4`: January to March **of the next calendar year**.
- A financial year is written with its first year in full and the last two digits of its second: the year that ends on 31 March 2026 is `2025-26`.

**Write `quarter_bills(bills)`.** Each bill is a dict: `no`, `date` (as `YYYY-MM-DD`) and `paise`. The bills come in no special order. A credit note has `paise` below zero and counts like any other bill.

**Return a list with one dict for each quarter that has at least one bill, earliest quarter first:** `year`, `quarter`, `bills` (how many) and `paise` (their sum).
