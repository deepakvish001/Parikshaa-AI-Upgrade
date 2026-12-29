**Write `check_totals(lines)`**: find every typed number in a block's school sheet that does not add up.

The block office typed the sheet by hand. "Your import is wrong," they say, "our total is 1,604 and yours is 1,595." Show them which line is wrong.

Each line is a dict with `row` (its row in the sheet), `kind`, `boys`, `girls` and `total`. A blank cell is `None`.

| `kind` | What it is |
|---|---|
| `school` | one school |
| `cluster` | the sums of the schools since the last `cluster` line, or since the top. It also has `schools`: how many schools these are |
| `block` | the last line, there exactly once: the sums of **all** schools, with `schools` too |

Schools between the last `cluster` line and the `block` line have no cluster, but count for the block.

What is right:

1. On a `school` line, `total` is `boys + girls`.
2. On a `cluster` or `block` line, `boys`, `girls` and `total` are each the sum of that column in its **school** lines, as typed there, even when a school's own `total` is wrong. So one mistake is named once.
3. In these sums a school's blank `boys` or `girls` is 0, and its blank `total` is `boys + girls`.
4. A blank cell is never named as wrong.

**Return a list of dicts `{"row", "column", "typed", "right"}`**, one for each wrong cell: line by line, and in a line in the order `schools`, `boys`, `girls`, `total`.
