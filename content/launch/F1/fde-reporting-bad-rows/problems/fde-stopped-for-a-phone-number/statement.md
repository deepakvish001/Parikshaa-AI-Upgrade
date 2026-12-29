**Write `sort_rows(levels, rows)`**: decide which rows of an enrolment sheet are loaded, which are stopped, and what the school is told.

Children were not loaded only because a phone number was missing, and a hill village has no phones. The education officer now sets a level for each code herself.

`levels` maps a code to `error`, `warning` or `off`. `rows` is a list of dicts:

- `row`: the row number in the sheet;
- `found`: the codes found in this row, all different;
- `agreed`: the codes for which the school wrote "yes, this is right".

The rules:

1. An `error` stops the row. The school **cannot** agree it away.
2. A `warning` never stops a row. If its code is in `agreed`, it is not told again.
3. A code that is `off` is never told and stops nothing.
4. A code that is **not in `levels`** is new. Treat it as an `error`.

**Return a dict with three lists**:

- `loaded`: the numbers of the rows that are not stopped, in the order given;
- `stopped`: the numbers of the stopped rows, in the order given;
- `messages`: one `[row, level, code]` for everything told, row by row. In a row all errors come first, then the warnings, each group in the order of `found`. A stopped row tells its warnings too.
