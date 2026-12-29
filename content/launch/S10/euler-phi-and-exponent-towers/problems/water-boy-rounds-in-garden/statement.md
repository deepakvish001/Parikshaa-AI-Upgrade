Count the different cycles formed by the rule `x → (a · x) mod m`.

- A round garden has beds `0` to `m - 1`.
- After watering bed `x`, a boy goes to bed `(a · x) mod m`.
- Start at any bed and he walks for ever, so sooner or later he repeats a **round**: a ring of beds visited in the same order. A bed that leads to itself is a round of one bed.

**Count the different rounds in the garden.** Two rounds are the same if they are made of the same beds.

Write the function `countRounds(m, a)` (in Python and C: `count_rounds`) that returns this count. It is called once for each garden.
