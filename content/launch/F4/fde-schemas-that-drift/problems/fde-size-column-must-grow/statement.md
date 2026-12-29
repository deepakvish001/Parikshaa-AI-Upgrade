A jewellery maker's database gives every column a fixed type. Tonight's load stopped: a workshop sent the size `free`, and the size column takes only whole numbers of 2 digits. The database admin lets you change a column at night, on one condition: **it may only get wider**. Everything that it can hold today must fit afterwards too.

**Write `widen(column, values)`.** It returns the type that the column needs. `values` are tonight's cells, text or `null`; skip `null` and empty text. The types are:

- `{"kind": "whole", "digits": d}`: whole numbers of at most `d` digits.
- `{"kind": "decimal", "digits": d, "places": p}`: at most `p` digits after the point and at most `d - p` before it.
- `{"kind": "date"}`: text of the form `YYYY-MM-DD`.
- `{"kind": "text", "length": n}`: any text of at most `n` characters.

A cell is a **number** when it is digits, perhaps with a `-` in front, perhaps with a point and more digits after it. The `-` is not a digit; every other digit counts as written, so `12.50` has 2 before and 2 after. But a cell with more than one digit before the point and a `0` first, such as `0417`, is a **code**, not a number: as a number it would lose its zero.

1. A `whole` or `decimal` column whose cells are all numbers stays a number column. It is `whole` only if it was `whole` and no cell has a point. Its places before the point, and its places after it, are each the most that the column has now or that a cell needs.
2. A `date` column whose cells all have the form of a date stays as it is.
3. In every other case the column becomes, or stays, `text`. Its length is that of the longest cell, but never less than the longest text that the column can hold **today**: `d + 1` for `whole` (the `-`), `d + 2` for `decimal` (the `-` and the point), 10 for `date`, `n` for `text`.
