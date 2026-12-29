**Find the least net cost of a truck trip from city `1` to city `n`**: tolls paid minus cashback received. It can be negative. If the trip cannot be made, the answer is `IMPOSSIBLE`.

- There are `m` **one-way** highways, each with a toll.
- There are `q` **cashback lanes**. A cashback lane goes one way from `a` to `b` and **pays the truck** `c` rupees.
- The truck may use **at most one** cashback lane, and only once. It may also use none.
- It may pass through any city, including `n`, more than once. The trip ends at city `n`.

Write `cashbackTrip(n, highways, lanes)` (in Python and C: `cashback_trip`), where a highway is `(u, v, toll)` and a lane is `(a, b, c)`. It returns the cost, or nothing (`None`, `null`, an empty value, or in C `0`) if impossible.
