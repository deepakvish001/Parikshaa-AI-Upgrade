On Meena's hill farm, water enters at pump `1`. Every pump stands beside one mango tree patch and feeds at most two more pumps. The **right** channel runs level, so its pump is on the **same contour line**. The **left** channel drops downhill, so its pump is on the **next line below**.

Pump 1 is on line `0`. You know the crates of mangoes picked beside each pump.

**Find the total crates of every contour line, from line 0 downwards.** Pumps that lie on the same line are added together even if no channel joins them directly.

Write the function `lineTotals` (in Python and C: `line_totals`) that returns the totals in order of line number.
