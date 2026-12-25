Apple growers send their fruit down to the market in village `n` in an electric tempo. Village `i` is at height `h_i`. Roads can be driven in both directions.

Driving a road of length `len` from village `u` to village `v` **costs `len + h_v − h_u` units** of charge. So going up costs more, and on a steep way down this number is negative: the tempo then **gains** that much charge.

The battery holds at most `C` units. The tempo may start a road only if its charge is at least the cost of that road. After the road the charge is `old charge − cost`, but never more than `C`: extra charge is lost. There are no chargers. It may use roads and villages again and again.

**For every village, find the smallest charge with which the tempo can start there and still reach village n.** If even a full battery is not enough, the value is `-1`.

Write the function `leastCharge(n, capacity, height, roads)` (in Python and C: `least_charge`) that returns the `n` values.
