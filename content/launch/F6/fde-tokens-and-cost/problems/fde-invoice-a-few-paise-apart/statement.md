**Find what is wrong in `invoice` and repair it**: its totals differ by a few paise from the vendor's invoice.

**What the customer saw.** A tuition company checks its model vendor's invoice against its own sheet before it pays. In January the sheet was 41 paise above, in February 17 paise below, on the same number of tokens. The program runs.

**`invoice(rows, tax)` should** follow the vendor's rules. Each row is one hour of usage: `model`, `kind` (`"input"`, `"cached"` or `"output"`), `tokens`, and `price`, a text such as `"0.0225"`: **rupees for 1,000 tokens**, up to six places after the point. `tax` is a text too: percent, such as `"18"` or `"12.5"`.

1. Rows with the same `model`, `kind` and `price` make **one line** of the invoice. A price that changed in the middle of the month gives two lines. Lines stand in the order in which they first appear. The same price is always written in the same way.
2. A line's `amount` is all its tokens times its price, rounded to the nearest paisa; exactly half a paisa goes **up**.
3. The tax is taken on the sum of the rounded lines, and rounded once in the same way. `total` is that sum plus the tax.

**Return a dict** with `lines` (each with `model`, `kind`, `price`, `tokens`, `amount`), `tax` and `total`. All amounts are texts in rupees with exactly two places: `"0.05"`, `"1204.50"`.
