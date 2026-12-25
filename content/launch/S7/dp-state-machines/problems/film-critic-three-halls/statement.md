A film critic attends a festival of `n` days with three halls, numbered 1, 2 and 3. Each day the critic watches the show in **exactly one** hall. The show in hall `h` on day `i` is worth `joy[i][h]` points.

Walking to a different hall from one day to the next is tiring. It costs `walk` points each time the hall changes. Staying in the same hall costs nothing, and the first day has no cost.

The critic has promised the organisers to **visit every one of the three halls at least once** during the festival.

**Find the largest total: joy points minus walking costs.**

Write the function `bestFestival(n, walk, joy)` (in Python and C: `best_festival`) that returns it.
