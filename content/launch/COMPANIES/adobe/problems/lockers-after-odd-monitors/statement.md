A school has a very long corridor of lockers numbered `1, 2, 3, ...`, all closed. There is one monitor for every **odd** number. Monitor `1` comes first, then monitor `3`, then monitor `5`, and so on forever. Monitor `k` changes every locker whose number is a multiple of `k`: a closed one is opened and an open one is closed. There are no monitors with even numbers.

The principal asks `q` questions. **For each question `L R`, find how many lockers from `L` to `R` (both included) are open after all the monitors have passed.**

Write the function `openLockers(L, R)` (in Python and C: `open_lockers`) that answers one question.
