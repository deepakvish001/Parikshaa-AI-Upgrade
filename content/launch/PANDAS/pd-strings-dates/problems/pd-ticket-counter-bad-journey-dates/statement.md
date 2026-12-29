Check journey dates typed by hand: count the bad entries and sort the good dates.

The right form is `day/month/year`, for example `7/3/2024` or `07/03/2024` for 7 March 2024. Day and month have 1 or 2 digits and the year has 4.

An entry is **bad** if it is not in this form, or if no such day exists (like `31/04/2024`).

**Write `check_dates(entries)`.** `entries` is a pandas Series of text. **Return two things:** the number of bad entries, and a list of all good dates as text `YYYY-MM-DD`, **from the earliest to the latest**. A date typed twice stays twice.
