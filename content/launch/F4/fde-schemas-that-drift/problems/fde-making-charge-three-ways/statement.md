A necklace workshop writes its making charge in three ways: by gram, by piece, or not at all when the owner has agreed a fixed rate on the phone. A plain "this column goes to that field" cannot say this. The customer's staff want to write rules such as "if `Basis` is `gm`, take `Rate`; if nothing is written, use 450".

**Write `map_row(mapping, row)`.** `mapping` is a list of fields, each a dict with `to`, a list `choices`, and sometimes `default`. A choice has either `take`, the name of a column, or `value`, a fixed value. It may also have `when`, a list of conditions. `row` is a dict from column to a cell, which is text or `null`. A missing column, `null` and a cell of nothing but spaces are all **blank**; every other cell is read without the spaces at its ends.

A condition names a `column` and has one test:

- `{"column": c, "is": [texts]}`: the cell equals one of the texts, and small or big letters make no difference. A blank cell never does.
- `{"column": c, "filled": true}` or `false`: the cell is filled, or is blank.

For each field:

1. The **first** choice whose conditions **all** hold is taken. A choice without `when` always holds.
2. It gives its `value`, or the cell of its column.
3. If no choice holds, or the taken cell is blank, the field gets its `default`. The later choices are **not** tried: a blank rate must not turn into a rate of another kind.
4. If the field has no `default`, it is not in the record at all. A `default` of `0`, `""`, `false` or `null` is a default like any other.

Return a dict with `record`, `defaulted` (the fields that got their default) and `unfilled` (the fields left out), both lists in the order of the mapping.
