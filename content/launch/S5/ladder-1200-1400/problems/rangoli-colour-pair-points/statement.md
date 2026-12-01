At a Diwali rangoli contest in Ahmedabad, every team gets a long strip of coloured powder dots in a row. The colours are red `R`, green `G`, yellow `Y` and blue `B`. The strip is the string `s`.

A team may clean up the strip, one pair of dots at a time. A pair is two dots that are **next to each other right now**:

- a red dot followed by a green dot, `RG`, earns `x` points;
- a green dot followed by a red dot, `GR`, earns `y` points.

The pair is swept away, and the strip **closes up**: the dots on both sides of the gap become neighbours. Yellow and blue dots are never swept away, and a pair can never jump over them. The team may stop at any time.

**Print the largest total of points a team can earn.**

If no pair can be removed, print `0`. Write the functions `removePairs(s, a, b)` and `bestPoints(s, x, y)` (in Python and C: `remove_pairs`, `best_points`). The strip can have `5 · 10^5` dots, so searching the strip again after every removal is too slow, and the total can pass `2^31`: use 64-bit integers.
