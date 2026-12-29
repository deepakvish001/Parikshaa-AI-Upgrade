**Find the smallest total driving cost to serve all `n` calls with two vans.**

- A place on a long straight highway is its kilometre mark. At the start van A stands at kilometre `s` and van B at kilometre `t`.
- The calls must be served **in the given order**. Call `i` is at kilometre `x_i`.
- For each call you send one van to `x_i`; it stays there until it is sent again. The other van does not move. Both vans may stand at the same place.
- Driving costs `p` rupees per kilometre for van A and `q` rupees per kilometre for van B.
- You know all the calls from the start.

Write the function `cheapestTrips(p, q, s, t, x)` (in Python and C: `cheapest_trips`) that returns this cost.
