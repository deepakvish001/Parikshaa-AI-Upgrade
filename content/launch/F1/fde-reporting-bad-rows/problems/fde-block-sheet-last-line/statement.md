A block office sends one sheet with all its schools. Under each group of schools, called a cluster, there is a line with the cluster's sums, and the last line is for the whole block. The officer's staff typed every number by hand. "Your import is wrong," they say, "our total is 1,604 and yours is 1,595." Before you argue, find out **which line of their sheet does not add up**.

**Write `check_totals(lines)`.** Each line is a dict with `row` (its row in the sheet), `kind`, and the columns `boys`, `girls` and `total`. A number may be `None`, which means that the cell is blank.

| `kind` | What it is |
|---|---|
| `school` | one school |
| `cluster` | the sums of the schools since the last `cluster` line, or since the top. It has one more column, `schools`: how many schools these are |
| `block` | the last line, there exactly once: the sums of **all** schools of the sheet, with the column `schools` too |

A school may stand between the last `cluster` line and the `block` line. It has no cluster, but it belongs to the block.

What is right:

- On a `school` line `total` must be `boys + girls`.
- On a `cluster` or `block` line each of `boys`, `girls` and `total` must be the sum of that column in its **school** lines, as they are typed there, even when a school's own `total` does not add up. So one typing mistake is named once, where it was made.
- In all these sums a school's blank `boys` or `girls` is 0, and its blank `total` is `boys + girls`.
- A blank cell is never named as wrong.

Return a list of dicts `{"row", "column", "typed", "right"}`, one for each cell with a wrong number: line by line, and inside a line in the order `schools`, `boys`, `girls`, `total`.
