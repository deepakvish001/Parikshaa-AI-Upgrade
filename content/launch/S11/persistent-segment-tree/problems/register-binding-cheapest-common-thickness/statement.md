`n` registers stand in a row, and register `i` has `a[i]` pages. To bind a set `l..r`, all its registers must get **the same number of pages** `T`.

- A register with fewer than `T` pages gets blank pages added. Each added page costs `u` rupees.
- A register with more than `T` pages has end pages cut off. Each cut page costs `d` rupees.

**For each of `q` separate questions `l`, `r`, `u`, `d`, find the smallest total cost, and the smallest `T` that gives this cost.** No register really changes.

Write the function `bestThickness(n, a, q, l, r, u, d)` (in Python and C: `best_thickness`) that returns, for every question, the pair `T` and cost.
