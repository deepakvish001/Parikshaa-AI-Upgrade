A truck goes from city `1` to city `n`. There are `m` **one-way** highways, each with a toll. The government also announces `q` **cashback lanes**. A cashback lane goes one way from `a` to `b`, and it **pays the truck** `c` rupees.

The truck may use **at most one** cashback lane, and only once. It may also use none. It may pass through any city, including `n`, more than once, and the trip ends at city `n`.

**Find the least net cost of the trip**: tolls paid minus cashback received. It can be negative. If the trip cannot be made, the answer is `IMPOSSIBLE`.

Write the function `cashbackTrip(n, highways, lanes)` (in Python and C: `cashback_trip`), where a highway is `(u, v, toll)` and a lane is `(a, b, c)`. It returns the cost, or nothing (`None`, `null`, an empty value, or in C `0`) if impossible.
