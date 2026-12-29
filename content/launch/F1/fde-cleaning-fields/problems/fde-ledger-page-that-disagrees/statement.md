A chain of medicine shops keeps one ledger page for each supplier. The pages were typed by several accountants, and each one wrote money in his own way. Before the pages go into the new system, you must read every amount and find the rows where the page itself was added up wrongly.

A page has an opening balance and rows with an `amount` and the `balance` printed after it. This is how the money is written:

- `₹`, `Rs` or `Rs.` may stand in front, and `/-` may stand after the number: `Rs.1,250/-` is 1250 rupees.
- Commas mean nothing, wherever they are: `1,25,000.50` and `125,000.50` are the same.
- After a dot there are one or two digits: `300.5` is 300 rupees 50 paise.
- An amount is minus if it has a `-` in front of the number, **or** stands in brackets, **or** has `Cr` after it. Some accountants use two of these together: `(450.00) Cr` is minus 450 once, not twice. `Dr` means plus.
- A lone `-` is zero. Capital letters and spaces do not matter.

**Write `check_page(opening, rows)`.** Return a dict with `moved`, the sum of all amounts in paise, and `wrong`, the numbers of the wrong rows. Rows count from 1. A row is wrong when its printed balance is not the balance **printed** in the row above (for row 1: the opening balance) plus its own amount.
