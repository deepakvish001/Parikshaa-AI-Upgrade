A cloth shop numbers its dye colours from `1` to `26`. The dyer gets an order slip with the colour codes written one after another, with no spaces. For example, `12` may mean colour 1 then colour 2, or colour 12 alone. A code never starts with `0`.

**Count the different lists of codes that the slip can mean.** Every digit must be used, in order. Return the count modulo `1000000007`. If the slip cannot be read at all, the count is `0`.

Write the function `countReadings(slip)` (in Python and C: `count_readings`) that returns this count.
