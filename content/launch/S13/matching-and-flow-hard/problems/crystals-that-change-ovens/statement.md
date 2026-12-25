A chemist dries crystals in `m` ovens and on one open shelf. Oven `j` starts with `p_j` places, and every place holds one crystal. The shelf has room for any number of crystals.

Every crystal has its own prices: `s` coins if it is dried on the shelf, and `c_j` coins if it is dried in oven `j`.

Then `q` events happen, one after another, of two kinds:

- `1 s c_1 ... c_m`: a new crystal with these prices comes;
- `2 j`: oven `j` gets one more place.

The drying starts only after all events, so **the whole plan may change after every event**: any crystal may move to the shelf or to any oven that has a free place. Moving is free. The price of a plan is the sum of the prices of all crystals that have come so far, each one at its spot.

**After every event, find the smallest possible price of a plan.**

Write the function `ovenCosts(m, places, events)` (in Python and C: `oven_costs`) that returns the price after each event.
