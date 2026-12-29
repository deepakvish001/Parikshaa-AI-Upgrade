The Dubai yard of a crane rental company keeps its handovers in a spreadsheet. You asked for an export, and the column "handed over" looks like this: `45292`, `45292.75`, `2026-03-04`, `not yet`. The yard manager says: "I typed dates everywhere!"

A spreadsheet keeps a date as a count of days. The manager opened the sheet for you, and there the cell with `45292` shows **1 January 2024**. One more is one day more, and the part after the point is the part of the day that has passed: `45292.75` is 1 January 2024 at 18:00.

**Write `read_handovers(cells)`.** For every cell give, in the same order:

- a number, or a text that is a number such as `"45292.75"`: date and time as `2024-01-01 18:00`, rounded to the **nearest minute**. If the rounded time is 00:00, give only the date, as `2024-01-01`;
- `null`, an empty text or a text of one space: `None`;
- any other text: the same text.

No time lies exactly half way between two minutes.
