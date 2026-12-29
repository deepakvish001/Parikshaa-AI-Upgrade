**For each pass, print `VALID` or `EXPIRED`.**

You get the **issue date** and **today's date**, written `DD-MM-YYYY` like `05-08-2025`. The pass is **valid** if today is **at most 30 days after** the issue date (0 days later counts). So a pass issued on `01-07-2025` is valid on `31-07-2025` (30 days later) but not on `01-08-2025` (31 days later).

Months have 28, 29, 30 or 31 days, and February has 29 in a **leap year**: a year divisible by 4 but not by 100, or divisible by 400. So 2024 is a leap year and 2025 is not.

The dates can be in different months or years, and today is never before the issue date.

The starter gives only the skeleton: you write the reading, solving and printing.
