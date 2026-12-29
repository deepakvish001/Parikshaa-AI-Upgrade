Decide whether the dates of a sheet are written day first or month first, and read them.

A crane rental company gets delivery sheets from yards in three countries. Nobody can say how a yard writes its dates, and last week a crane went out on the wrong day.

**One sheet has one order** for all its dates: day first (`17/4/2026`) or month first (`4/17/2026`). An order is **possible** if with it every date of the sheet exists and none lies after `sent_on`, the day on which the sheet was sent.

**Write `read_column(sent_on, cells)`.** A cell is a text such as `3/4/2026` or `03/04/2026`, or `None` if it is empty.

**Return a dict with `order` and `dates`:**

- only one order is possible: `order` is `"day first"` or `"month first"`;
- both are possible and give the same dates for the whole sheet: `"same"`;
- both are possible and give different dates: `"ask the yard"`, and `dates` is `[]`;
- none is possible: `"broken"`, and `dates` is `[]`.

In the first two cases `dates` holds every cell as `YYYY-MM-DD`, with `None` for an empty one.
