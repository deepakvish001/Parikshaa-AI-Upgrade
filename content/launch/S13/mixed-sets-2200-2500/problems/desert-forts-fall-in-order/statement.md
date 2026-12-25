There are `n` desert forts, joined by `n − 1` roads so that every fort can be reached from every other. Fort `i` has the strength `s[i]`. Two forts with a road between them are **neighbours**.

An army must take all the forts, one after another, **in any order it likes**. It may jump anywhere: the next fort need not be near the last one. When it takes fort `v`, it loses

- `s[v]` soldiers, and
- as many more soldiers as the strength of the **strongest neighbour** of `v` that is not taken yet (nothing more if all neighbours are taken).

The army also has `engines` siege engines. A fort taken with an engine costs **no soldiers at all**. Each engine works once, and it is fine to leave some unused.

**Find the least number of soldiers the army can lose in total.**

Write the function `leastLoss(n, engines, s, road)` (in Python and C: `least_loss`) that returns this number.
