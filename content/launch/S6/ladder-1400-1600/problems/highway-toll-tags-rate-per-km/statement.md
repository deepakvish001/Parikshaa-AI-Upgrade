**Find the smallest total of tag prices and tolls for a trip from town `1` to town `n`, or `-1` if it cannot be reached.**

- There are `n` towns and `m` two-way highways. Highway `u v len` is `len` km long.
- Toll is charged per km, at the rate of the **tag** you carry. The starting tag costs `10` rupees per km.
- The shop in town `i` sells a tag with rate `r[i]` rupees per km for `c[i]` rupees. A town with `r[i] = 0` has no shop.
- In a town with a shop you may buy its tag. The new tag **replaces** the old one. Buying is never forced.
- Towns and highways may be used more than once.

Write `cheapestTrip(n, rate, price, roads)` (in Python and C: `cheapest_trip`).
