For every group call, pick the exchange whose farthest user is as near as possible.

- `n` exchanges are joined as a tree. Exchange `1` is the main one. Every other exchange `i` has a cable to a parent `p_i` with a smaller number, and a signal needs `w_i` microseconds to pass it, in either direction.
- A call has `k` users at exchanges `a_1, ..., a_k`, all different.
- The host may be **any** of the `n` exchanges. Its **delay** is the largest signal time from the host to any user of the call.

**For every call, return the host with the smallest delay, and that delay.** If several give it, take the smallest number.

Write the function `relaySpots(parent, weight, calls)` (in Python and C: `relay_spots`).
