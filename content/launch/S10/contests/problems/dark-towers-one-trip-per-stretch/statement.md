There are `n` towers along a highway, numbered `1` to `n`. The warning lamp of each tower is either working (`0`) or dark (`1`).

A repair crew fixes one **unbroken stretch** of dark towers in one trip: dark towers that stand next to each other need only one trip.

You get `q` requests, in order:

- `1 i`: the lamp of tower `i` changes: working becomes dark, dark becomes working.
- `2 l r`: a crew is responsible only for towers `l` to `r`. **How many trips does it need to fix all dark lamps in this part?** A stretch that goes beyond the part counts once, and only its towers inside the part matter. The lamps are not repaired by this request.

Write the function `countTrips(lamps, queries)` (in Python and C: `count_trips`) that returns the answers of all requests of type `2`.
