A cave system has `n` caves joined by `n - 1` tunnels, so that there is exactly one way between any two caves. Rescue teams put one radio set into every cave and tune it to a channel. Channels are the whole numbers `1, 2, 3, ...` without an upper end, and different caves may use the same channel.

- A set in cave `v` on channel `c` uses `power[v] · c` units of power.
- Two caves joined by a tunnel disturb each other. For a tunnel with number `gap`, the channels of its two ends must differ by **at least** `gap`.

Caves that are not joined directly do not disturb each other.

**Find the smallest total power of all radio sets.**

Write the function `leastPower(n, power, tunnels)` (in Python and C: `least_power`) that returns this total.
