Find the earliest minute a guest can reach stop `n` using shuttles.

- There are `n` stops and `r` one-way routes. Route `j` is a list of `k_j` stops in visiting order; a stop may repeat.
- Route `j` shuttles leave its first stop at minutes `0, p_j, 2p_j, 3p_j, ...`, for ever. Driving from the `i`-th stop to the next takes `t_i` minutes. Shuttles do not wait.
- The guest is at stop `1` at minute `0`. They may board any shuttle at their stop, even at the minute they arrive, ride as far as they like, and get off anywhere. Changing takes no time.

**Find the earliest minute at stop `n`, or `-1` if impossible.**

Write the function `earliestArrival` (in Python and C: `earliest_arrival`).
