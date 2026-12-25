There are `m` trains. Train `i` halts at `k[i]` stations, and `halts[i]` lists their codes. A train never halts twice at one station.

A passenger can change between two trains at every station where both halt. The help desk gets `q` questions. Question `j` names two trains `x[j]` and `y[j]`, which may be the same train.

**For every question, find the number of stations where both trains halt.**

Write the function `sharedHalts(halts, x, y)` (in Python and C: `shared_halts`) that returns the answers in order. Trains are numbered from `1`.
