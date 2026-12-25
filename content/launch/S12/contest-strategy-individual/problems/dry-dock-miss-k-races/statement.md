A sailing league gives your ship a rating that starts at `start`. There are `n` races; race `i` changes the rating by `delta[i]`, and after every race the rating is pushed back into the range from `low` to `high`: below `low` it becomes `low`, above `high` it becomes `high`.

Your ship must go to dry dock and **miss exactly `k` races in a row**. A missed race changes nothing. The other changes stay as listed.

**Find the highest final rating you can have, and the first missed race for it.** If several choices give that rating, take the earliest first missed race. Races are numbered from 1.

Write the function `bestFinal(start, low, high, k, delta)` (in Python and C: `best_final`).
