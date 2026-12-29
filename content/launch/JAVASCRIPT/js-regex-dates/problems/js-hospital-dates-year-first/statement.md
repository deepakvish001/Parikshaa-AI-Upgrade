**Write the function `fixDates(line)`** that returns the line with **every** day/month/year date (such as `5/3/2026`, which becomes `2026-03-05`) rewritten as `yyyy-mm-dd`, where day and month always have two digits.

A **date** here is: 1 or 2 digits (day), `/`, 1 or 2 digits (month), `/`, exactly 4 digits (year). The character just before it and the character just after it must not be a digit or a `/`. So `12/5/2026/7` holds no date.

All other characters stay as they are. Do not check whether the day or month exists in a calendar.
