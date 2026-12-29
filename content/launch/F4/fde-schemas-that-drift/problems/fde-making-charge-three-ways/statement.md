Build a record from a row, where each field takes the first choice whose conditions hold.

A necklace workshop writes its making charge by gram, by piece or not at all. The customer's staff want rules such as "if `Basis` is `gm`, take `Rate`; if nothing is written, use 450".

**Write `map_row(mapping, row)`.** `row` is a dict from column to text or `null`. `mapping` is a list of fields, each a dict with `to`, `choices` and sometimes `default`. A choice has `take` (a column) or `value` (a fixed value), and sometimes `when`, a list of conditions.

A missing column, `null` and only spaces are **blank**. Read every other cell without the spaces at its ends.

A condition is one of:

- `{"column": c, "is": [texts]}`: the cell equals one of the texts, in small or big letters. A blank cell never does.
- `{"column": c, "filled": true}` or `false`: the cell is filled, or is blank.

For each field:

1. Take the **first** choice whose conditions **all** hold. Without `when` it always holds.
2. It gives its `value`, or the cell of its column.
3. If no choice holds, or the taken cell is blank, use the `default`. Do **not** try later choices.
4. If there is no `default`, leave the field out. A `default` of `0`, `""`, `false` or `null` is still a default.

**Return a dict** with `record`, `defaulted` (fields that got their default) and `unfilled` (fields left out), both lists in the order of the mapping.
