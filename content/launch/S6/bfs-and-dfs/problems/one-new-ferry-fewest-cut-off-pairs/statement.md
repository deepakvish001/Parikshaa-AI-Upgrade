A lake has `n` islands and `m` two-way ferries. Two islands are **cut off** from each other when no chain of ferries joins them.

The lake board has money for **at most one** new ferry, and may join any two islands with it.

**Find the smallest possible number of cut off pairs of islands after that.** A pair is counted once: islands 2 and 5 are the same pair as islands 5 and 2.

Write the function `cutOffPairs(n, u, v)` (in Python and C: `cut_off_pairs`). Ferry `i` joins `u[i]` and `v[i]`. The answer can be larger than a 32-bit integer.
