A machine in a factory prints the model codes of finished parts one after another on a paper strip, with **no gaps**. Every code is a whole number from `1` to `top`, written without leading zeros. You are given the strip as a string of digits `s`.

Read the strip as a list of codes that uses every digit, in order. Two readings are different if the cuts between codes differ.

**Count the readings of the strip, modulo `1000000007`.** A strip may have no reading at all.

Write the function `countReadings(top, s)` (in Python and C: `count_readings`) that returns the count.
