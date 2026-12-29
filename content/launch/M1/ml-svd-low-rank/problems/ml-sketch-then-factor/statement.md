Find the best rank-`k` approximation of `A` inside the column space of a random sketch, and report its singular values and the lost share.

`A` is a big table. `G` has one row per column of `A` and `l` columns of random numbers. With `p` extra passes the sketch is the `l` columns of

$$Y = (A A^\top)^p A \, G$$

A table is **reachable** when each of its columns is a sum of multiples of the columns of $Y$. It has **at most `k` layers** when it is a sum of at most `k` tables (one column) times (one row).

Let $T$ be the reachable table with at most `k` layers closest to $A$, with $\sum_{ij} (A_{ij} - T_{ij})^2$ smallest.

**Write `sketch_layers(A, G, p, k)`** and **return:**

- the array of the `k` singular values of $T$, largest first, padded with zeros if there are fewer;
- the lost share $\sum_{ij} (A_{ij} - T_{ij})^2 \; / \; \sum_{ij} A_{ij}^2$ (0 for a table of zeros).

Computing $Y$ exactly as written gets worse with more passes: its columns all come out pointing the same way. The formula only says which $T$ is meant; how you get there is up to you. $T$ is not the plain best `k`-layer table without the word reachable.

The test tables are small, and every ready `np.linalg` call is allowed.
