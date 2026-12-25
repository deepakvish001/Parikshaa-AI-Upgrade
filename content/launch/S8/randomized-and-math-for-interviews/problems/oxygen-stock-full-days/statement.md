In a hospital, a ward uses `a` oxygen cylinders on day `1`. The number of patients grows, so every next day it uses `d` cylinders more than the day before: `a`, `a + d`, `a + 2d`, and so on. The ward has `b` cylinders in stock.

A day counts only if the stock covers **the whole need of that day** and of all days before it.

**For each ward, find the largest number of full days.** The numbers are big, so check where your program can overflow.

Write the function `fullDays(a, d, b)` (in Python and C: `full_days`) that returns this count.
