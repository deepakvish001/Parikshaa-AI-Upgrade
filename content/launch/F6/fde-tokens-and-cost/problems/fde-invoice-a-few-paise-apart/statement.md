Every month the tuition company checks the model vendor's invoice against its own usage sheet before it pays.

**What the customer saw.** "Your sheet and the invoice never agree. In January we were 41 paise above them, in February 17 paise below, on the same number of tokens. My auditor does not sign a bill that is *nearly* right." The accountant also sent the vendor's rules, and they are the rules you must follow.

**`invoice(rows, tax)` should** work like this. Each row is one hour of usage: `model`, `kind` (`"input"`, `"cached"` or `"output"`), `tokens`, and `price`, a text such as `"0.0225"`: **rupees for 1,000 tokens**, up to six places after the point. `tax` is a text too: percent, such as `"18"` or `"12.5"`.

- Rows with the same `model`, `kind` and `price` make **one line** of the invoice. A price that changed in the middle of the month gives two lines. Lines stand in the order in which they first appear. The same price is always written in the same way.
- A line's `amount` is all its tokens times its price, rounded to the nearest paisa; exactly half a paisa goes **up**.
- The tax is taken on the sum of the rounded lines, and rounded once in the same way. `total` is that sum plus the tax.

Return a dict with `lines` (each with `model`, `kind`, `price`, `tokens`, `amount`), `tax` and `total`. All amounts are texts in rupees with exactly two places: `"0.05"`, `"1204.50"`.

The program runs. **Find what is wrong and repair `invoice`.**
