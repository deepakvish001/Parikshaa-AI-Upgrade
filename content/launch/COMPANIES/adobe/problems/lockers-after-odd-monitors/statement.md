Count the lockers in a range that are open after only the odd-numbered monitors have toggled them. Lockers are numbered `1, 2, 3, ...`, all closed. There is one monitor for every **odd** number: `1`, then `3`, then `5`, and so on forever. Monitor `k` changes every locker whose number is a multiple of `k`: closed is opened and open is closed.

There are `q` questions. **For each question `L R`, find how many lockers from `L` to `R` (both included) are open after all the monitors have passed.**

Write the function `openLockers(L, R)` (in Python and C: `open_lockers`) that answers one question.
