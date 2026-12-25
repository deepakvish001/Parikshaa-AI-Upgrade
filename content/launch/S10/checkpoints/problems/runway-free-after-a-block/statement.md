`n` flights land on one runway in a fixed order, numbered `1` to `n`. Flight `i` reaches the airport at minute `a_i` and then needs the runway for `p_i` minutes.

A flight starts landing as soon as it has arrived **and** the flight before it has finished. Arrival minutes are not sorted: a flight that arrives early still waits for its turn.

You get `q` operations of two types:

- `1 i a p`: flight `i` now arrives at minute `a` and needs `p` minutes. The change stays.
- `2 l r s`: suppose only flights `l` to `r` land, in order, and the runway is busy with other work until minute `s`. **At what minute does flight `r` finish?** This changes nothing.

Write the function `runwayFree(a, p, ops)` (in Python and C: `runway_free`) that returns the answers of the type 2 operations in order.
