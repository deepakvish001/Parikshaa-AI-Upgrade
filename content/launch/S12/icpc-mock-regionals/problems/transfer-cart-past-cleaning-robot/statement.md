A factory floor has `n` stations joined by `m` lanes. A lane can be used in both directions. A transfer cart is at station `1` at second `0` and has to reach station `n`.

A cleaning robot repeats a fixed tour of length `L`: at second `s` it is at station `p[s mod L]`. It moves by its own rails, so its next station can be any station.

Every second the cart does one of these:

- it drives along one lane to a neighbour station;
- it stays where it is, only if the station has a **parking bay**.

The cart must never meet the robot:

- at any second (also second `0`) the two must not be at the same station;
- they must not pass each other: while the cart drives from `u` to `v`, the robot must not go from `v` to `u` in that same second.

**Find the earliest second at which the cart is at station `n`, or `-1` if it can never get there.**

Write the function `fastestCart(n, bay, edges, patrol)` (in Python and C: `fastest_cart`).
