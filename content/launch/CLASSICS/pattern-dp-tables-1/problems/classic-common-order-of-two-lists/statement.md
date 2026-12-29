Find the most stations that two trains both stop at, in the same order.

- List `a` holds the station codes of the first train, in the order it stops at them.
- List `b` does the same for the second train.
- No train stops at a station twice.

You pick some stations where **both** trains stop, such that the two trains reach the picked stations **in the same order**. The picked stations need not be next to each other on either route.

**Find the largest number of stations you can pick.**

Write the function `sharedStops(a, b)` (in Python and C: `shared_stops`) that returns this number.
