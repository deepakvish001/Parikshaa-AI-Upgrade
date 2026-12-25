Rangers fenced a meadow with `n` wooden posts. The posts are the corners of a **convex** polygon, given counter-clockwise, and every post stands on a point with integer coordinates. One tuft of sweet grass grows on **every** integer point of the meadow.

Two elephant herds will share the meadow. A ranger will tie one straight rope between two posts that are **not neighbours**. The rope cuts the meadow into two parts, one for each herd. A herd gets only the tufts **strictly inside** its part: a tuft on the fence or on the rope is eaten by nobody.

A rope is **fair** if the numbers of tufts of the two parts differ by at most `d`.

**Count the fair ropes.** The rope between posts `i` and `j` is the same as the rope between `j` and `i`.

Write the function `fairRopes(n, x, y, d)` (in Python and C: `fair_ropes`) that returns this count.
