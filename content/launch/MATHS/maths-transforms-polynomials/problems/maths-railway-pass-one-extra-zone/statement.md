There are `m` zones, `0` to `m-1`, and `n` trains. Bit `j` (worth `2^j`) of `zones[i]` is `1` when train `i` runs through zone `j`; its fare is `fare[i]`. A **pass** is any set of zones, also the empty set. It **covers** a train when **at most one** zone of the train is not in the pass. The **value** of a pass is the sum of the fares of the trains it covers.

**For every `d` from `0` to `m`, find the largest value among passes with exactly `d` zones, and how many passes of `d` zones reach it.**

Write the function `bestPasses(m, zones, fare)` (in Python and C: `best_passes`) that returns, for each `d`, the pair of the best value and the number of passes.
