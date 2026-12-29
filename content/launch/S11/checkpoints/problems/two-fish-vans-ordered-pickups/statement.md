Find the smallest total fuel cost of serving `n` requests with two vans on a straight road.

- Van A starts at kilometre `sa` and van B at `sb`. Driving A costs `p` rupees per kilometre, B costs `q`.
- Request `i` is at kilometre `x[i]`. Requests must be served **strictly in the given order**: one of the vans drives to it, and only then can the next start.
- A van stays where it is until sent again.
- Any van may also be driven at any other time, at its usual cost.
- Both vans may stand at the same kilometre.

Write the function `cheapestFuel(sa, sb, p, q, x)` (in Python and C: `cheapest_fuel`). **Return the smallest cost.**
