**Find the fewest coins needed to get from island `1` to island `n`.** If island `n` cannot be reached even by paying, the answer is `-1`.

- There are `n` islands and `m` channels. The water in a channel flows one way, from island `a` to island `b`.
- Going with the flow is free.
- Going the other way, from `b` to `a`, costs exactly `1` coin.
- You may use any channel as often as you like. The number of channels you pass does not matter.

Write `fewestCoins(n, channels)` (in Python and C: `fewest_coins`) that returns this number.
