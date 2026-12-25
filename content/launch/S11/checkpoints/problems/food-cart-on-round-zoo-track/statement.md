A round track in a zoo has `n` enclosures, numbered `0` to `n - 1` in order. An automatic food cart starts at enclosure `0` at minute `0`. Every minute it jumps exactly `k` enclosures forward, going round the track. So at minute `t` it is at enclosure `(k × t) mod n`.

The cart drops food wherever it stands at the end of a jump, and also at enclosure `0` at minute `0`.

`m` enclosures have hungry animals.

**Find the first minute by which all `m` hungry enclosures have got food.** If some hungry enclosure never gets food, the answer is `-1`.

Write the function `lastFed(n, k, hungry)` (in Python and C: `last_fed`) that returns this minute.
