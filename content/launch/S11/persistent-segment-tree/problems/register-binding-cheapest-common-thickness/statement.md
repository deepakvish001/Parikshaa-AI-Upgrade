The State Archive binds its registers in sets. There are `n` registers in a row, and register `i` has `a[i]` pages. A set `l..r` is bound only after all its registers are given **the same number of pages** `T`.

- A register with fewer than `T` pages gets blank pages added. Each added page costs `u` rupees.
- A register with more than `T` pages has its empty end pages cut off. Each cut page costs `d` rupees.

You are asked `q` separate questions. Each gives `l`, `r`, `u` and `d`. No register really changes.

**For every question, find the smallest total cost, and the smallest `T` that gives this cost.**

Write the function `bestThickness(n, a, q, l, r, u, d)` (in Python and C: `best_thickness`) that returns, for every question, the pair `T` and cost.
