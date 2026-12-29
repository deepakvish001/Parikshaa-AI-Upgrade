Give `n` lighthouses distinct codes using as few nights `m` as possible.

- A **code** is the set of nights, out of nights `1` to `m`, on which a lamp burns.
- Every lighthouse burns on **at least one** night.
- No two lighthouses have **the same** set of nights.
- On any one night **at most `k`** lighthouses burn.

Any correct codes with the smallest `m` are accepted.

Write the function `nightSignals(n, k)` (in Python and C: `night_signals`). **In Python, C++ and JavaScript return `m` and then the codes, a list of `n` lists of nights.** In Java add the codes to the list `codes` and return `m`. In C return `m` and write the number of nights of each code into `size` and the nights, code after code, into `nights`.
