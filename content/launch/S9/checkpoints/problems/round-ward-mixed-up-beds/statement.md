**Find the smallest number of porter trips needed to get every patient into the right bed.**

There are `n` beds numbered `1` to `n` in a circle, so bed `n` is next to bed `1`. Patient `x` belongs in bed `x`, but bed `i` now has patient `p[i]`.

Two patients can change places in two ways:

- **Skip swap:** their beds have exactly one bed between them, in either direction around the circle. It is free.
- **Side swap:** their beds are next to each other. It costs one porter trip.

Any number of skip swaps may be used, in any order.

Write the function `fewestPorterTrips(n, p)` (in Python and C: `fewest_porter_trips`) that returns this number.
