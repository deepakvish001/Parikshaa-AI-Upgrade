Find every way to make an invoice add up by changing one digit of one number.

A customs broker reads invoices from faded faxes. The reader sometimes takes a 1 for a 7, or a 3 for an 8. It never loses or adds a digit.

An invoice is a dict with `lines`, each with `qty`, `price` and `amount`, and with `subtotal`, `freight`, `discount` and `total`. Money is in whole cents. It **adds up** when all of this is true:

- in every line, `qty` times `price` is `amount`;
- the amounts of all lines together are `subtotal`;
- `subtotal` plus `freight` minus `discount` is `total`.

**Write `find_slip(invoice)`. Return** a dict with `ok` and `fixes`:

- If the invoice adds up as it was read, `ok` is `True` and `fixes` is an empty list.
- Otherwise `ok` is `False`, and `fixes` holds every way to make the whole invoice add up by changing **one digit of one number**. It is empty if there is none.

A fix is `{"field": ..., "line": ..., "value": ...}`:

- `field`: the name of the number;
- `line`: its line counted from 1, or 0 for the four numbers at the bottom;
- `value`: the repaired value.

A number keeps its count of digits, so a number with more than one digit cannot begin with 0 after a repair. The order of the fixes does not matter.
