Summarise dairy milk entries month by month. There can be several entries on one day, none on many days, and they are not in date order.

**Write `month_report(df)`.** `df` has the text column `date` (`YYYY-MM-DD`) and the whole number column `litres`. For **every calendar month from the month of the earliest entry to the month of the latest**, return `(end, total, gap)`:

- `end`: the last day of that month, as `YYYY-MM-DD`;
- `total`: the litres of that month;
- `gap`: how many days the month's latest entry is before `end` (0 if it is on the last day), or `None` if the month has no entry.

A month with no entry still appears, with total `0`. **Return the months** in time order.
