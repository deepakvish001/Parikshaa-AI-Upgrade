**Example 1: an average with 2 decimals** (in the casting section). The marks are 7 and 8. `(a + b) / 2` in int would give 7. Writing `2.0` makes the division a double division: 15 / 2.0 = 7.5, printed as `7.50`.

**Example 2: where the cast goes** (in the casting section). A bill of 10 rupees split among 4 people. `total / people` prints `2`. `(double) total / people` prints `2.50`. Try `(double) (total / people)` yourself: it prints `2.00`, because the cut happened before the cast.

**Example 3: math functions** (in the math section). For `-7 3`: `abs(-7)` = 7, `min` = -7, `max` = 3, `sqrt(49.0)` = 7.00 and the cube of 3 by multiplying, 27.

**Example 4: floor and ceil with integers** (in the dry run below). 130 students, 40 seats: 3 full buses, but 4 buses needed.

For each example, find one input where a beginner's version would give a different answer: for instance, Example 1 with `(a + b) / 2`, or Example 4 with `students / seats` used for the number of buses.
