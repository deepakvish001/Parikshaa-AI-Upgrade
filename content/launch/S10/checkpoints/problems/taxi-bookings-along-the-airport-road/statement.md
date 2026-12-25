A long straight road runs through the airport city. A taxi driver sees today's `n` bookings on the phone. Booking `i` says: be at kilometre mark `p_i` at minute `s_i`, and the passenger gets off at kilometre mark `q_i` at minute `e_i`, paying `f_i` rupees.

With an empty taxi the driver needs 1 minute for each kilometre, in either direction, and may wait anywhere. So booking `j` can be done after booking `i` only if `s_j - e_i ≥ |p_j - q_i|`. The first booking of the day can be any booking, because the driver starts wherever they like. A booking is either done completely or not at all.

**Find the largest total fare the driver can collect.**

Write the function `bestEarnings(rides)` (in Python and C: `best_earnings`), where each ride is `s, p, e, q, f`.
