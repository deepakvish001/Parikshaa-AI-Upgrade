A scorer counts in how many ways a batter can score exactly `runs` runs in `balls` balls. A batter has a fixed list of shots, and every ball is one shot from that list. The order of the balls matters. The count is kept modulo `1000000007`.

The counting function is already written. It has the form `ways(self, balls, runs)` and calls `self(...)` when it needs a smaller case. Without a memory it is far too slow.

**Write the function `memoize(fn)`.** It returns a new function `memo`. The call `memo(a, b)` must return `fn(memo, a, b)`, but `fn` may run **only once** for each pair `(a, b)`. Later calls with the same pair return the saved answer, also when that answer is `0`. Every function made by `memoize` has its **own** memory.

The program makes one memo for each of the two batters. For every question it prints the answer and how many times `fn` ran while answering it.
