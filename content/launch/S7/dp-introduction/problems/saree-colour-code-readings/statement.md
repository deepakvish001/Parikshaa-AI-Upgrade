Count the different lists of codes that a string of digits can mean.

Every whole number from `lo` to `hi` is a colour code, and no other number is. The slip has the codes written one after another, with no spaces. A code never starts with `0`.

For example, with codes from `1` to `40`, the slip `12` may mean colour 1 then colour 2, or colour 12 alone.

Every digit must be used, in order. If the slip cannot be read at all, the count is `0`.

**Return the number of readings, modulo `1000000007`.**

Write the function `countReadings(slip, lo, hi)` (in Python and C: `count_readings`) that returns this count.
