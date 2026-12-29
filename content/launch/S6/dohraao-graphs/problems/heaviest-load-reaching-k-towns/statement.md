**For each of `q` questions `s k`, find the heaviest load with which a truck in town `s` can still reach at least `k` towns**, counting `s` itself.

- There are `n` towns and `m` two-way roads.
- Road `u v w` can be used only if the load is **at most `w`**.
- The truck may drive over as many roads as it likes.

If even the lightest load cannot reach `k` towns, the answer is `-1`.

Write `heaviestLoads(n, roads, questions)` (in Python and C: `heaviest_loads`) that returns the answers in order.
