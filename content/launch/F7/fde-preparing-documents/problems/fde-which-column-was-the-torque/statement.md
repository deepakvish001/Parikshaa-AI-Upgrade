A mechanic asked a pump maker's chat how tight the M10 screws must be. The chat found `| M10 | 49 | 8.8 |` and answered "8.8". The table had been cut in the middle, and its first row, `| screw | torque Nm | class |`, was in another part. So was the line above it: "Table 4: cover, TR-20".

**Write `cut_page(lines, size)`.** `lines` are the lines of one section. A line that begins with `|` is a **row**. Rows that follow each other without another line between them are one **table**, and its first row names the columns. If the line just before the first row begins with `Table `, it is the **caption** and belongs to the table.

Put the lines into parts from top to bottom. The length of a part is the number of characters of its lines together, line ends not counted. It must not pass `size`, except where a rule says so.

1. A **line** outside a table goes into the last part if it fits there, otherwise it begins a new part. A line is never cut: if it is longer than `size`, it is still one line, in a part that is too long.
2. A **table with its caption** goes into the last part if it fits there as a whole, otherwise it begins a new part.
3. A table that is longer than `size` with its caption cannot stay whole. It begins a new part and is cut between rows. **Every piece begins with the caption**, if there is one, **and the row of column names**. Then come as many of the next rows as fit, but at least one, even if that is too long. Each piece is a part.

After a table, the next lines go on with rule 1 or 2 in the last part. Return the list of parts, each a list of lines.
