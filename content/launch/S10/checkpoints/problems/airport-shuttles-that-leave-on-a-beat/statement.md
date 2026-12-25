The airport city has `n` shuttle stops, numbered `1` to `n`. There are `r` shuttle routes. Route `j` is a list of `k_j` stops in the order they are visited, and it goes one way only. A stop may appear more than once in a route.

The shuttles of route `j` leave its first stop at minutes `0, p_j, 2p_j, 3p_j, ...`, for ever. Driving from the `i`-th stop of the route to the next takes `t_i` minutes. A shuttle does not wait at any stop.

A guest is at stop `1` at minute `0` and wants to reach the terminal at stop `n`. The guest may get on any shuttle that is at their stop, even at the very minute they arrive there, ride as far as they like, and get off at any stop. Changing shuttles takes no time.

**Find the earliest minute at which the guest can be at stop `n`, or `-1` if it is impossible.**

Write the function `earliestArrival` (in Python and C: `earliest_arrival`).
