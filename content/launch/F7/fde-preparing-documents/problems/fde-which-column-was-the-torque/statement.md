Cut the lines of a manual section into parts of at most `size` characters, so that every piece of a table keeps its caption and column names.

Asked how tight the M10 screws must be, a chat found `| M10 | 49 | 8.8 |` and answered "8.8". The first row, `| screw | torque Nm | class |`, and "Table 4: cover, TR-20" above it were in another part.

**Write `cut_page(lines, size)`.** `lines` are the lines of one section.

- A line that begins with `|` is a **row**. Rows directly after each other are one **table**; the first names the columns.
- If the line just before the first row begins with `Table `, it is the table's **caption** and belongs to it.
- A part's length is the number of characters of its lines, without line ends. It passes `size` only where a rule says so.

From top to bottom:

1. A **line** outside a table goes into the last part if it fits, otherwise it begins a new part. A line is never cut, even if it is longer than `size`.
2. A **table with its caption** goes into the last part if it fits there as a whole, otherwise it begins a new part.
3. If table and caption together are longer than `size`, they begin a new part and are cut between rows. **Every piece begins with the caption**, if there is one, **and the row of column names**. Then come as many of the next rows as fit, but at least one, even if that is too long. Each piece is a part.

The lines after a table go on in the last part.

**Return the list of parts**, each a list of lines.
