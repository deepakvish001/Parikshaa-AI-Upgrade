A sub-division's reports are built from meter readings. A meter reader has found some wrong readings, and rebuilding three years of reports takes two nights. The assistant engineer asks: "It was only this one reading. Which days do you really have to run again?"

A reading is the number on the meter at the end of a day. Meters are read every few days, so the **use** of a day comes from two readings: the last one **before** that day, and the first one **on or after** it. The units between the two are shared out over the days between them. If one of the two is missing, the day has no use yet.

- The use of a day must run again if, after the corrections, its two readings are not the same as before: another day, another number, or one of them is there now and was not, or the other way round. (It counts even if the shared units come out equal.) A day that had no use before and has none afterwards need not run.
- The **report** of a day adds up the use of all meters over the last `window` days, that day included. It must run again if the use of any meter on any of those days must. There are reports up to the day `last`, and no later ones.

**Write `run_again(readings, corrections, window, last)`.** `readings` goes from a meter to a dict from day to `kwh`. A correction has `meter`, `day` and `kwh`, the right number for that day; there may have been no reading for it. If `kwh` is `None`, there was never a reading on that day, and it must go. All corrections are made together.

Return a dict:

- `"use"`: from each meter with such days to its list of `[from, to]`, both days included;
- `"report"`: the list of `[from, to]` of the reports, for all meters together.

Each list is in the order of the days, and ranges that overlap or follow each other without a gap are joined into one. Leave out meters with nothing to run again.
