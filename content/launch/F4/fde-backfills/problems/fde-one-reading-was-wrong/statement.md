**Write `run_again(readings, corrections, window, last)`**: find the days whose meter use, and whose report, must be computed again after some readings were corrected.

An electricity office found a few wrong readings. Rebuilding three years of reports takes two nights, so it wants to run only the days that need it.

- `readings`: from a meter to a dict from day to `kwh`, the number on the meter at the end of that day.
- `corrections`: dicts with `meter`, `day` and `kwh`, the right number for that day; it may have had no reading. `None` means there was never a reading on that day, and it must go. All corrections are made together.

**Use.** Meters are read every few days. The use of a day comes from two readings: the last one **before** that day, and the first one **on or after** it. The units between the two are shared out over the days between them. If one of the two is missing, the day has no use.

The use must run again if its two readings are not the same as before: another day, another number, or one that came or went. This counts even if the shared units come out equal. A day without use both before and after need not run.

**Report.** The report of a day adds up the use of all meters over the last `window` days, that day included. It must run again if any use in it must. There are no reports after the day `last`.

**Return a dict**:

- `"use"`: from each meter to its list of `[from, to]`, both days included. Leave out meters with nothing to run again;
- `"report"`: the list of `[from, to]` for the reports of all meters together.

Each list is in the order of the days. Ranges that overlap or follow each other without a gap are joined.
