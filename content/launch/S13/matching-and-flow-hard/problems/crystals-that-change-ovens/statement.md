**After each of `q` events, find the smallest possible price of placing all crystals.** There are `m` ovens and one open shelf. Oven `j` starts with `p_j` places, each for one crystal. The shelf has unlimited room.

Each crystal costs `s` coins on the shelf and `c_j` coins in oven `j`. Events:

- `1 s c_1 ... c_m`: a new crystal with these prices comes;
- `2 j`: oven `j` gets one more place.

Drying starts only after all events, so **the whole plan may change after every event**: any crystal may move to the shelf or to any oven with a free place, for free. The price of a plan is the sum of the prices of all crystals so far, each at its spot.

Write `ovenCosts(m, places, events)` (in Python and C: `oven_costs`) that returns the price after each event.
