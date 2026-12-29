Find the type that a database column needs to hold tonight's cells, and still everything it can hold today.

A workshop sent a jewellery maker the size `free`, and the load stopped: the column takes whole numbers of 2 digits. The admin's condition: **a column may only get wider**.

**Write `widen(column, values)`.** `column` is today's type. `values` are the cells, text or `null`; skip `null` and empty text. **Return the new type**, one of:

- `{"kind": "whole", "digits": d}`: whole numbers of at most `d` digits.
- `{"kind": "decimal", "digits": d, "places": p}`: at most `p` digits after the point and `d - p` before it.
- `{"kind": "date"}`: text of the form `YYYY-MM-DD`.
- `{"kind": "text", "length": n}`: text of at most `n` characters.

A **number** is digits, perhaps with a `-` in front, perhaps with a point and more digits. The `-` is not a digit; all others count as written: `12.50` has 2 before and 2 after. A cell like `0417`, with more than one digit before the point and a `0` first, is a **code**, not a number.

1. A `whole` or `decimal` column with only numbers stays a number column. It is `whole` only if it was `whole` and no cell has a point. Its places before the point, and those after it, are each the most that the column has now or a cell needs.
2. A `date` column whose cells all have the form of a date stays.
3. Every other column becomes, or stays, `text`. Its length is that of the longest cell, but at least the longest text the column can hold **today**: `d + 1` for `whole` (the `-`), `d + 2` for `decimal` (the `-` and the point), 10 for `date`, `n` for `text`.
