A city bus depot in Pune sells a **monthly pass**. The conductor checks two dates on it: the **issue date** printed on the pass and **today's date**. Both are written as `DD-MM-YYYY`, for example `05-08-2025`.

The pass is **valid** if today is **at most 30 days after** the issue date. So a pass issued on `01-07-2025` is still valid on `31-07-2025` (30 days later), but not on `01-08-2025` (31 days later). On the issue date itself (0 days later) it is valid.

Count the days carefully. Months have 28, 29, 30 or 31 days, and February has 29 days in a **leap year**. A year is a leap year if it can be divided by 4 but not by 100, or if it can be divided by 400. So 2024 is a leap year and 2025 is not.

**For each pass, print `VALID` or `EXPIRED`.**

The two dates can be in different months or different years, and today is never before the issue date.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
