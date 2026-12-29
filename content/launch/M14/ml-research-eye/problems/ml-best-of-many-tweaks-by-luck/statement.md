`m` tweaks of a model were tried with the same `n` seeds. Find how much of the best win is luck, and each tweak's corrected p-value counts.

**Write two functions**, the second using the first:

- `world_totals(base, scores)`: integer-valued array `(2**n, m)`, the total of every tweak in every world. Row 0 is the real world; other order is free.
- `lucky_best(base, scores)`: returns luck, best, and three arrays of `m` counts (input order): own, full, step.

`base` is 1-D integers, length `n`; `scores` `(m, n)`. A score is test photos right. $d_{ji}$ = tweak $j$'s score minus base's with seed $i$; the **total** of $j$ is $\sum_i d_{ji}$.

**Worlds.** Each of $2^n$ worlds gives each seed a sign $\pm 1$ and multiplies that seed's differences **for all tweaks together**. All-$+1$ is the real world and counts too.

- **Luck**: the largest total in a world, averaged over worlds, divided by $n$. **Best**: largest real total divided by $n$.
- **Own count** of $j$: worlds where $j$'s total is at least its real total.
- **Full count**: worlds where the largest total over all tweaks is at least $j$'s real total.
- **Step count**: order tweaks by falling real total; for place $i$, count worlds where the largest total over places $i, i+1, \dots, m$ is at least its real total. If the previous place's count is larger, use that.

Equal real totals may be ordered any way (same counts). Do not change the inputs.
