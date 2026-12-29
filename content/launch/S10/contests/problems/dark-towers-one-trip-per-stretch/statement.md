Count the unbroken stretches of dark lamps in a given part of a highway, while lamps keep changing.

`n` towers are numbered `1` to `n`. Each lamp is working (`0`) or dark (`1`). Dark towers next to each other form one stretch and need one repair trip.

You get `q` requests, in order:

- `1 i`: the lamp of tower `i` changes: working becomes dark, dark becomes working.
- `2 l r`: look only at towers `l` to `r`. **How many trips are needed to fix all dark lamps there?** A stretch that goes beyond this part counts once, and only its towers inside the part matter. This request repairs nothing.

Write the function `countTrips(lamps, queries)` (in Python and C: `count_trips`) that returns the answers of all requests of type `2`.
