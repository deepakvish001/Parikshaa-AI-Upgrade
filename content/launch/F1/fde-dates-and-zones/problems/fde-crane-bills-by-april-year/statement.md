A company rents out cranes in India, Dubai and Singapore. Its head office is in Pune, so its financial year runs from 1 April to 31 March. The accountant sends a list of bills and says: "Your dashboard shows our January bills in Q1. For us that is Q4."

In this office the quarters are:

- `Q1`: April to June, `Q2`: July to September, `Q3`: October to December;
- `Q4`: January to March **of the next calendar year**.

A financial year is written with its first year in full and the last two digits of its second: the year that ends on 31 March 2026 is `2025-26`.

**Write `quarter_bills(bills)`.** Each bill is a dict: `no`, `date` (as `YYYY-MM-DD`) and `paise`. A credit note is a bill with `paise` below zero, and it counts like any other bill.

Return one dict for each quarter that has at least one bill, **earliest quarter first**: `year`, `quarter`, `bills` (how many) and `paise` (their sum). The bills come in no special order.
