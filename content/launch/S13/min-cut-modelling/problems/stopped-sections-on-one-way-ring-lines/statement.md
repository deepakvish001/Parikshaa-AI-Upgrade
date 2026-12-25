A metro has `n` stops and `m` ring lines. Ring line `i` has a list of stops `s_1, s_2, ..., s_k`. Its trains go from `s_1` to `s_2`, then to `s_3`, and so on, and from `s_k` back to `s_1`. They run **only in this direction**, all day long. The ride from one stop of the list to the next one is a **section**, so this line has `k` sections. A list may name a stop more than once, but two stops that follow each other are always different.

Passengers may change between lines at any stop. Two lines may run between the same two stops; these are still different sections.

The metro can stop sections for repair. Stopping one section of line `i` costs `w_i`. All other sections, of this line and of other lines, keep running.

For two different stops `a` and `b`, the **price** of `(a, b)` is the smallest total cost of stopped sections after which nobody can travel from `a` to `b`. If nobody can travel from `a` to `b` even now, the price is `0`.

You get `q` budgets. **For each budget `x`, count the ordered pairs `(a, b)` with `a ≠ b` whose price is at most `x`.** The pairs `(a, b)` and `(b, a)` are counted separately.

Write the function `countCheapPairs(n, lines, budgets)` (in Python and C: `count_cheap_pairs`) that returns the `q` counts.
