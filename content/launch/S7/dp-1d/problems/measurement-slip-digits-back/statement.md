Farida's tailor shop writes all the measurements of a customer on one slip. Today the helper forgot the spaces, so the slip is just one long string of digits `s`.

Farida knows that every measurement is a whole number from `lo` to `hi` (both included), and that nobody in her shop writes a number starting with `0`.

**Count the ways to cut the slip into measurements.** All digits must be used, in order. Two ways are different if some cut is at a different place. The count can be huge, so give it modulo `1000000007`.

Write the function `countReadings(s, lo, hi)` (in Python and C: `count_readings`) that returns this count.
