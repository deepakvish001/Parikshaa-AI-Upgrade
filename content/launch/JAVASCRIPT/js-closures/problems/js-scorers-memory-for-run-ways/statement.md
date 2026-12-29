**Write the function `memoize(fn)`.** It returns a new function `memo`. The call `memo(a, b)` must return `fn(memo, a, b)`, but `fn` may run **only once** for each pair `(a, b)`. Later calls with the same pair return the saved answer, also when that answer is `0`. Every function made by `memoize` has its **own** memory.

The function you are given is already written, in the form `ways(self, balls, runs)`, and calls `self(...)` for a smaller case. It counts, modulo `1000000007`, the ways to score exactly `runs` runs in `balls` balls from a batter's fixed list of shots (order matters). Without a memory it is far too slow.

The program makes one memo for each of the two batters. For every question it prints the answer and how many times `fn` ran while answering it.
