Count the ways to cut a string of digits `s` into codes, modulo `1000000007`.

- Every code is a whole number from `1` to `top`, written without leading zeros.
- The codes are printed one after another with **no gaps**.
- A reading uses every digit, in order.
- Two readings are different if the cuts between codes differ.

**Return the number of readings modulo `1000000007`.** A strip may have no reading at all.

Write the function `countReadings(top, s)` (in Python and C: `count_readings`) that returns the count.
