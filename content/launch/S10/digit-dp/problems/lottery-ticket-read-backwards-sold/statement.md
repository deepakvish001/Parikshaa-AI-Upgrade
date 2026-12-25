A lottery prints every ticket with exactly `w` digits, so leading zeros are part of the number. The stall has sold all tickets from `lo` to `hi`.

A clerk sometimes reads a ticket **from the wrong end**: `0473` is read as `3740`. A ticket is **safe** if it is sold and the number read backwards is also a sold ticket. The two numbers may be equal.

**Count the safe tickets**, modulo `1000000007`.

Write the function `countBothWays(lo, hi)` (in Python and C: `count_both_ways`). Both arguments are strings of `w` digits.
