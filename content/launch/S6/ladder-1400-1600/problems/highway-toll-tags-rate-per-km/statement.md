A truck must drive from town `1` to town `n`. There are `m` two-way highways, and highway `u v len` is `len` km long.

Highway toll is charged per km, at the rate of the **tag** the truck is carrying. At the start it carries the basic tag, which costs `10` rupees per km.

Some towns have a tag shop. The shop in town `i` sells a tag with rate `r[i]` rupees per km for a price of `c[i]` rupees. A town with `r[i] = 0` has no shop. When the truck is in a town with a shop, it may buy that tag. The new tag **replaces** the old one, which is thrown away. Buying is never forced.

**Find the smallest total of tag prices and tolls for the trip, or `-1` if town `n` cannot be reached.** Towns and highways may be used more than once.

Write the function `cheapestTrip(n, rate, price, roads)` (in Python and C: `cheapest_trip`).
