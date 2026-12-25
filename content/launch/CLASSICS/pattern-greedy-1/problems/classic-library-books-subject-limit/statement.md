A college library has a list of `n` books it could buy. Book `i` has a **demand score** `values[i]` and a **subject** `labels[i]`, given as a number.

The library can buy **at most `m` books**, and **at most `c` books of any one subject**, so that the new shelf is not filled by a single subject. Each book in the list can be bought once.

**Find the largest possible total demand score of the books bought.**

Write the function `bestTotal(values, labels, m, c)` (in Python and C: `best_total`) that returns this total.
