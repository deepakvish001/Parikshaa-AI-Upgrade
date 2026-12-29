**Find the smallest total power of all radio sets.** `n` caves form a tree with `n - 1` tunnels. Each cave gets one channel `1, 2, 3, ...` (no upper end); channels may repeat.

- A set in cave `v` on channel `c` uses `power[v] · c` units.
- For a tunnel with number `gap`, the channels at its two ends must differ by **at least** `gap`.

Caves not joined directly do not disturb each other.

Write `leastPower(n, power, tunnels)` (in Python and C: `least_power`) that returns this total.
