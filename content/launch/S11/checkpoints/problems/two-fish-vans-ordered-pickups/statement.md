An aquarium shipper has two vans on a straight coast road. Van A waits at kilometre `sa` and van B at kilometre `sb`. Driving van A costs `p` rupees per kilometre, and driving van B costs `q` rupees per kilometre.

Today `n` shops want their fish picked up. Request `i` is at kilometre `x[i]`. The requests must be served **strictly in the given order**: for each one, one of the two vans drives to it, and the next request can start only after that. A van that reached a request stays there until it is sent again. Any van may also be driven at any other time, at its usual cost. Both vans may stand at the same kilometre.

**Find the smallest total fuel cost of serving all requests.**

Write the function `cheapestFuel(sa, sb, p, q, x)` (in Python and C: `cheapest_fuel`) that returns this cost.
