A customs broker reads invoices from faded faxes. The reader sometimes takes one digit for another: a 1 for a 7, a 3 for an 8. It never loses or adds a digit. When an invoice does not add up, a clerk adds everything again by hand and looks for the bad number. That takes ten minutes, and the ship does not wait.

An invoice is a dict with `lines`, each with `qty`, `price` and `amount`, and with `subtotal`, `freight`, `discount` and `total`. Money is in whole cents. It **adds up** when all of this is true:

- in every line, `qty` times `price` is `amount`;
- the amounts of all lines together are `subtotal`;
- `subtotal` plus `freight` minus `discount` is `total`.

**Write `find_slip(invoice)`.** Return a dict with `ok` and `fixes`:

- `ok` is `True` when the invoice adds up as it was read. Then `fixes` is an empty list.
- Otherwise `fixes` holds every way to make the whole invoice add up by changing **one digit of one number**. A fix is `{"field": ..., "line": ..., "value": ...}`: the name of the number, its line counted from 1, or 0 for the four numbers at the bottom, and the repaired value.

A number keeps its count of digits, so a number with more than one digit cannot begin with 0 after a repair. Sometimes there are several fixes, and the clerk looks at only those places. Sometimes there is none: then more than one digit is wrong. The order of the fixes does not matter, the program around your function sorts them.
