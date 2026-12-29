**Your ship must miss exactly `k` races in a row. Find the highest final rating you can have, and the first missed race for it.**

- The rating starts at `start`. There are `n` races, and race `i` changes it by `delta[i]`.
- After every race the rating is pushed back into the range: below `low` it becomes `low`, above `high` it becomes `high`.
- A missed race changes nothing. The other changes stay as listed.
- If several choices give the best rating, take the earliest first missed race. Races are numbered from 1.

Write the function `bestFinal(start, low, high, k, delta)` (in Python and C: `best_final`).
