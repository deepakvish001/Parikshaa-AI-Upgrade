**For each of `q` questions `u v`, say whether junction `u` is in the race zone and `v` in the open zone in all, some or no cheapest splits.** There are `n` junctions and `m` one-way roads. Junction `1` is always in the **race zone**, junction `n` always in the **open zone**; every other junction goes to either.

Every road from a race zone junction to an open zone junction is guarded, costing `c` for road `i`. Other roads cost nothing. A split is **cheapest** when no split costs less; there may be many.

- `ALWAYS`: in every cheapest split;
- `SOMETIMES`: in at least one, but not all;
- `NEVER`: in none.

Both things must hold in the same split. If `u` and `v` are the same junction, the answer is `NEVER`.

Write `cordonQuestions(n, roads, questions)` (in Python and C: `cordon_questions`) that returns the answers in order.
