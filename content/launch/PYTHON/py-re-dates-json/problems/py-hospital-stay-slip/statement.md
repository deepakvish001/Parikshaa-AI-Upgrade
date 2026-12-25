A hospital counter prints a slip when a patient goes home. It gets the moment of admission and the moment of leaving, each as `dd/mm/yyyy HH:MM` (24-hour clock).

**Write the function `slip(admit, leave)`** that returns one line with these parts, separated by single spaces:

1. the leaving date as `yyyy-mm-dd`;
2. its weekday as `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat` or `Sun`;
3. the time stayed as `Dd Hh Mm` (whole days of 24 hours, then hours, then minutes), for example `2d 0h 5m`;
4. the nights: how many times the date changed during the stay;
5. the Sundays: how many Sunday dates the stay touched, the first and last date included.

Return `INVALID` if a date does not exist in the calendar, or if the leaving moment is before the admission. Leaving at the same minute is valid.
