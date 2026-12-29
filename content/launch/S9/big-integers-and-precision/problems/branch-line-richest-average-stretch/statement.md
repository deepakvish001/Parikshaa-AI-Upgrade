**For every station `v`, find how many stations are in its stretch with the largest average.** If several stretches have the same largest average, take the **longest**.

- Stations form a tree with station `1` as the head. Every other station `i` hangs from an earlier station `parent[i]`, one step nearer to the head.
- Station `i` earned `gain[i]` rupees (negative means a loss).
- A **stretch ending at station v** is `v`, then its parent, then the parent of that, and so on, up to any station on the way to station `1`. It always contains `v`.
- Its **average** is the sum of its gains divided by its number of stations.

Write the function `bestStretch(parent, gain)` (in Python and C: `best_stretch`) that returns these `n` lengths.
