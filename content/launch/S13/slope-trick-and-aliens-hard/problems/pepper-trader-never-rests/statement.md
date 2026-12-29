**Find the least total rupees paid to porters over `n` days.** A trader starts at mark `0` of a straight road; marks to the west are negative.

Every day they move **exactly** `step` km, east or west, chosen each day, turning only at night.

On the evening of day `i` a buyer waits at `post[i]`. A porter charges 1 rupee per km, so spending that night at mark `x` costs `|x - post[i]|` rupees.

Write `porterCost(n, step, post)` (in Python and C: `porter_cost`) that returns this number.
