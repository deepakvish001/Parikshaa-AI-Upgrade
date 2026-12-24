An airline has `n` airports, numbered from the biggest to the smallest, and `m` one-way flights. Its staff fly on a pass. A pass of **level `t`** allows a change of planes only at airports numbered `1` to `t`. The first and the last airport of a trip may have any number. A pass of level `0` allows direct flights only.

For each of `q` questions `a b t`, **find the cheapest total fare from airport `a` to airport `b` with a pass of level `t`.** If no such trip exists, the answer is `-1`.

Write the function `passFares(n, flights, queries)` (in Python and C: `pass_fares`) that returns the answers in order.
