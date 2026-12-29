**Find how many kinds of villages there are, and how many villages the largest kind has.**

- There are `n` villages joined as a tree: `n - 1` two-way roads, and every village can reach every other one.
- You have the road map **without any names or numbers**.
- Two villages `a` and `b` are **of the same kind** if the villages can be renumbered so that the set of roads stays exactly the same and `a` gets the number of `b`.

Write the function `kindsOfVillages(n, roads)` (in Python and C: `kinds_of_villages`) that returns these two numbers.
