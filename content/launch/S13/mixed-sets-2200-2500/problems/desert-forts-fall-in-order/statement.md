**Find the least total number of soldiers lost when an army takes all `n` forts.** The forts are joined by `n − 1` roads so that every fort can be reached from every other. Fort `i` has strength `s[i]`. Forts joined by a road are **neighbours**.

The army takes forts one after another, **in any order**, jumping anywhere. Taking fort `v` costs:

- `s[v]` soldiers, plus
- the strength of the **strongest neighbour** of `v` not taken yet (nothing if all neighbours are taken).

There are `engines` siege engines. A fort taken with an engine costs **no soldiers at all**. Each engine works once, and some may stay unused.

Write `leastLoss(n, engines, s, road)` (in Python and C: `least_loss`) that returns this number.
