A round ward has `n` beds numbered `1` to `n` in a circle, so bed `n` is next to bed `1`. Each bed has one patient. The patients are numbered `1` to `n` too, and patient `x` belongs in bed `x`. After a fire drill they lie in the wrong beds: bed `i` now has patient `p[i]`.

Two patients can change places in two ways:

- **Skip swap:** their beds have exactly one bed between them, going around the circle in either direction. The two nurses on duty do this for free.
- **Side swap:** their beds are next to each other. This needs one trip of the porter.

**What is the smallest number of porter trips needed to get every patient into the right bed?** Any number of skip swaps may be used, in any order.

Write the function `fewestPorterTrips(n, p)` (in Python and C: `fewest_porter_trips`) that returns this number.
