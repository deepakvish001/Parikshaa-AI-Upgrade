A farm keeps a rain gauge log. Some days were never written. Some rows hold `-` because nobody could read the gauge. A day may also have two rows.

A day is **covered** if at least one of its rows holds a number (0 is a number). Look at every calendar day **from the earliest date in the log to the latest**, counting `-` rows too. A day that is not covered is **missing**.

**Write `missing_days(df)`.** `df` has the text column `date` (`YYYY-MM-DD`) and the column `mm`, which is `NaN` where the log has `-`. Return `(count, longest, start)`: the number of missing days, the length of the longest run of missing days in a row, and the first day of that run as `YYYY-MM-DD`. If two runs are equally long, take the earlier one. If no day is missing, return `(0, 0, "NONE")`.
