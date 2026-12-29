Turn a spreadsheet column, in which dates became numbers, back into dates and times.

A crane yard exported its handovers. The manager typed dates everywhere, but the column looks like this: `45292`, `45292.75`, `2026-03-04`, `not yet`.

A spreadsheet keeps a date as a count of days. `45292` is **1 January 2024**, and one more is one day more. The part after the point is the part of the day that has passed: `45292.75` is 1 January 2024 at 18:00.

**Write `read_handovers(cells)`. Return a list with one value for each cell, in the same order:**

- A number, or a text that is a number such as `"45292.75"`: date and time as `2024-01-01 18:00`, rounded to the **nearest minute** (never exactly half way). If the rounded time is 00:00, only the date, as `2024-01-01`.
- `null`, an empty text or a text of one space: `None`.
- Any other text: the same text.
