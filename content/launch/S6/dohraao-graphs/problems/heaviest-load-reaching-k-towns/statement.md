There are `n` towns and `m` two-way roads. Road `u v w` crosses a bridge that lets a truck pass only if its load is **at most `w`**.

A transport firm asks `q` questions. Question `s k`: a truck stands in town `s`. What is the heaviest load with which it can still reach **at least `k` towns**, counting `s` itself? It may drive over as many roads as it likes.

**Answer every question.** If even the lightest load cannot reach `k` towns, the answer is `-1`.

Write the function `heaviestLoads(n, roads, questions)` (in Python and C: `heaviest_loads`) that returns the answers in order.
