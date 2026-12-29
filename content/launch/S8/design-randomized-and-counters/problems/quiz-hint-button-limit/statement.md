Allow each player at most `k` hints in any `window` seconds.

Every player has a separate limit.

- `tap(player, t)`: the player taps the hint button at second `t`. Look at the hints this player **was given** at a second `s` with `t - window < s ≤ t`. If there are fewer than `k`, give the hint and return `1`. Otherwise return `0`.

A tap that gets `0` gives no hint, so it does not count later. The times `t` of the calls never go down, and several taps can happen at the same second.

**Write the class `HintLimit`** with the constructor `HintLimit(k, window)` and the method `tap`, fast enough for many calls. In C the names are `limit_new` and `limit_tap`.
