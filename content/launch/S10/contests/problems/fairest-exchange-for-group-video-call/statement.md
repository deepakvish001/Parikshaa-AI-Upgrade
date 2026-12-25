A video-call company has `n` exchanges joined by cables in a tree. Exchange `1` is the main one. Every other exchange `i` has one cable to a parent exchange `p_i` with a smaller number. A signal needs `w_i` microseconds to pass that cable, in either direction.

A group call has `k` users. Their exchanges are `a_1, ..., a_k`, all different. The company must pick **one exchange to host the call**. It may be any of the `n` exchanges, not only one of the users' exchanges. The **delay** of a host is the largest signal time from the host to any user of the call.

**For every call, find the host with the smallest delay, and that delay.** If several exchanges give the smallest delay, take the one with the smallest number.

Write the function `relaySpots(parent, weight, calls)` (in Python and C: `relay_spots`) that returns a host and a delay for every call.
