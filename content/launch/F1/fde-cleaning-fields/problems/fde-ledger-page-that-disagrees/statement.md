Read the amounts of a ledger page, add them up, and find the rows whose printed balance is wrong.

A chain of medicine shops keeps one page for each supplier, and every accountant typed money in his own way. A page has an opening balance and rows, each with an `amount` and the `balance` printed after it.

How money is written:

- `₹`, `Rs` or `Rs.` may stand in front, and `/-` after the number: `Rs.1,250/-` is 1250 rupees.
- Commas mean nothing, wherever they are: `1,25,000.50` and `125,000.50` are the same.
- After a dot there are one or two digits: `300.5` is 300 rupees 50 paise.
- An amount is minus with a `-` in front of the number, **or** in brackets, **or** with `Cr` after it. Two of these are still one minus: `(450.00) Cr` is minus 450. `Dr` means plus.
- A lone `-` is zero. Capital letters and spaces do not matter.

**Write `check_page(opening, rows)`. Return a dict:**

- `moved`: the sum of all amounts, in paise.
- `wrong`: the numbers of the wrong rows, counted from 1. A row is right when its balance is the balance **printed** in the row above (for row 1: the opening balance) plus its own amount.
