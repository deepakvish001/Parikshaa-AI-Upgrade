Find the first minute by which all `m` hungry enclosures have got food.

- A round track has `n` enclosures, numbered `0` to `n - 1`.
- A food cart starts at enclosure `0` at minute `0`. Every minute it jumps exactly `k` enclosures forward, so at minute `t` it is at `(k × t) mod n`.
- It drops food where it stands at the end of each jump, and also at enclosure `0` at minute `0`.

Write the function `lastFed(n, k, hungry)` (in Python and C: `last_fed`). **Return that minute, or `-1` if some hungry enclosure never gets food.**
