A river delta has `n` islands and `m` channels. The water in every channel flows one way, from island `a` to island `b`. Your small boat drifts with the flow for free. To go through a channel the other way, from `b` to `a`, you must pay a boatman exactly `1` coin. You may use any channel as often as you like.

**Find the fewest coins needed to get from island `1` to island `n`.** The number of channels you pass does not matter. If island `n` cannot be reached even by paying, the answer is `-1`.

Write the function `fewestCoins(n, channels)` (in Python and C: `fewest_coins`) that returns this number.
