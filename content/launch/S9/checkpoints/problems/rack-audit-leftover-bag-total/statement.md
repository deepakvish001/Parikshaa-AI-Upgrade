A blood bank keeps `n` bags in one row. Bag `i` carries the number `a[i]`.

In an **audit**, the technician takes one stretch of neighbouring bags and places it on an empty table. Then she repeats this step: pick two bags that are **next to each other** and whose numbers are **both even or both odd**, send both to the lab, and close the gap. She stops when no such pair is left.

She audits **every** stretch of the row once, one at a time. **Find the total number of bags left on the table, added over all audits.** It can be shown that the number left in one audit does not depend on which pairs she picks.

Write the function `totalLeft(a)` (in Python and C: `total_left`).
