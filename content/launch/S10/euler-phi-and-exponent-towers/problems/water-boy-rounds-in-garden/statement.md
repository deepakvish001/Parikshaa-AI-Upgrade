A round garden has `m` flower beds, numbered `0` to `m - 1`. A water boy follows one rule: after watering bed `x`, he goes to bed `(a · x) mod m`.

Start him at any bed and he walks for ever, so sooner or later he repeats a **round**: a ring of beds that he keeps visiting in the same order. A bed that leads to itself is a round of one bed.

**Count the different rounds that exist in the garden.** Two rounds are the same if they are made of the same beds.

Write the function `countRounds(m, a)` (in Python and C: `count_rounds`) that returns this count. It is called once for each garden.
