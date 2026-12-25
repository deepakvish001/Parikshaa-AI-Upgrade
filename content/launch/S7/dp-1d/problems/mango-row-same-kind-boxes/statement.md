Irfan has a row of mangoes on his stall. The row is a string `s`, where each letter tells the kind of one mango: `K` (Kesar), `D` (Dasheri) or `L` (Langra).

He cuts the row into boxes **without changing the order**. Every box takes mangoes that stand next to each other, holds **exactly 2 or exactly 3** of them, and all mangoes in one box must be of **the same kind**. No mango may be left out.

**Count the different ways to box the whole row.** Two ways are different if some box starts or ends at a different place. Give the count modulo `1000000007`.

Write the function `countPackings(s)` (in Python and C: `count_packings`) that returns this count.
