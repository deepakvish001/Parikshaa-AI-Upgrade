A town has `k` gardens joined by one-way lanes. `ways[i][j]` is the number of different lanes that go from garden `i` to garden `j` (it can be a lane from a garden back to itself). Walking any lane takes exactly 1 minute, and a stroller never stops.

There are `q` questions. Each one gives `s t lo hi`: a stroll starts at garden `s`, lasts at least `lo` minutes and at most `hi` minutes, and ends at garden `t`.

**For every question, count the different strolls, modulo `1000000007`.** Two strolls are different if they have a different length or use a different lane at some minute. A stroll of 0 minutes exists only when `s = t`.

Write the function `windowWalks(ways, queries)` (in Python and C: `window_walks`) that returns the answers in the order of the questions.
