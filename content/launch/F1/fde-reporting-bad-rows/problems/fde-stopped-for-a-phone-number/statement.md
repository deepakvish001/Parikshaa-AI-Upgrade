On the first day of the new enrolment system 212 children were not loaded. The reason was a missing phone number, and a hill village has no phones. The education officer says: "Stop a child only when the row is really wrong. For the rest, tell the school and go on." She now sets a level for each code herself.

**Write `sort_rows(levels, rows)`.** `levels` maps a code to its level: `error`, `warning` or `off`. `rows` is a list of dicts:

- `row`: the row number in the sheet;
- `found`: the codes the checks found in this row, all different;
- `agreed`: the codes for which the school has written "yes, this is right".

The rules:

- An `error` stops the row. The school **cannot** agree it away.
- A `warning` never stops a row. When its code is in `agreed`, it is not told again.
- A code that is `off` is never told and stops nothing.
- A code that is **not in `levels`** is new, and nobody has decided about it yet. Treat it as an `error`.

Return a dict with three lists:

- `loaded`: the numbers of the rows that are not stopped, in the order given;
- `stopped`: the numbers of the stopped rows, in the order given;
- `messages`: one `[row, level, code]` for everything that is told, row by row. Inside a row all errors come first, then the warnings, and each of the two groups keeps the order of `found`. A stopped row tells its warnings too.
