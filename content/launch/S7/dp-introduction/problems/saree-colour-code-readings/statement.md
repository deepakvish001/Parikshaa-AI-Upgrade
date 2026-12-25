A cloth shop numbers its dye colours from `lo` to `hi`. Every whole number in that range is a colour code, and no other number is. The dyer gets an order slip with the codes written one after another, with no spaces. A code never starts with `0`.

For example, with codes from `1` to `40`, the slip `12` may mean colour 1 then colour 2, or colour 12 alone.

**Count the different lists of codes that the slip can mean.** Every digit must be used, in order. Return the count modulo `1000000007`. If the slip cannot be read at all, the count is `0`.

Write the function `countReadings(slip, lo, hi)` (in Python and C: `count_readings`) that returns this count.
