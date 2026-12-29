A crane rental company gets a delivery sheet from each of its yards in India, Dubai and Singapore. Every sheet is written by one program, so **one sheet has one order** for all its dates: day first (`17/4/2026`) or month first (`4/17/2026`). Nobody can say which. Last week a crane went out on 4 March instead of 3 April.

You know one more thing: deliveries are written down after they happen, so no date lies after `sent_on`, the day on which the sheet was sent.

An order is **possible** if with it every date of the sheet exists and none lies after `sent_on`.

**Write `read_column(sent_on, cells)`.** A cell is a text such as `3/4/2026` or `03/04/2026`, or `None` for an empty cell. Return a dict with `order` and `dates`:

- only one order is possible: `order` is `"day first"` or `"month first"`;
- both are possible and give the same dates for the whole sheet: `order` is `"same"`;
- both are possible and give different dates: `order` is `"ask the yard"`, and `dates` is `[]`;
- none is possible: `order` is `"broken"`, and `dates` is `[]`.

In the first two cases `dates` holds every cell as `YYYY-MM-DD`, with `None` for an empty one.
