Choose bookings that can all be done in turn so that the total fare is as large as possible.

- There are `n` bookings. Booking `i`: be at kilometre mark `p_i` at minute `s_i`; the passenger gets off at mark `q_i` at minute `e_i` and pays `f_i` rupees.
- An empty taxi needs 1 minute per kilometre, either direction, and may wait anywhere.
- So booking `j` can follow booking `i` only if `s_j - e_i ≥ |p_j - q_i|`.
- The first booking can be any one. A booking is done completely or not at all.

**Find the largest total fare.**

Write the function `bestEarnings(rides)` (in Python and C: `best_earnings`), where each ride is `s, p, e, q, f`.
