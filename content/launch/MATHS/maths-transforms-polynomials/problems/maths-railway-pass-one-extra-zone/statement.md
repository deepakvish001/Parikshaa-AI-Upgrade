A railway has `m` zones, numbered `0` to `m-1`, and `n` trains. Train `i` runs through a set of zones given by the number `zones[i]`: bit `j` (the bit worth `2^j`) is `1` when the train runs through zone `j`. Its fare is `fare[i]`.

A **pass** is any set of zones, also the empty set. A pass **covers** a train when **at most one** zone of the train is not in the pass. The **value** of a pass is the sum of the fares of all the trains it covers.

**For every `d` from `0` to `m`, find the largest value among the passes with exactly `d` zones, and how many passes of `d` zones reach that value.**

Write the function `bestPasses(m, zones, fare)` (in Python and C: `best_passes`) that returns, for each `d`, the pair of the best value and the number of passes.
