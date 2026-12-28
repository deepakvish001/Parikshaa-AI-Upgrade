A print shop keeps an album as a table `A`: one row per photo, one column per spot of the paper. The table is far too big to be split into all its layers. But it can be multiplied, so the shop looks at it through a few random mixes of its columns only.

The mixes are given: `G` has one row per column of `A` and `l` columns of random numbers. With `p` extra passes over the album the mixes are the `l` columns of

$$Y = (A A^\top)^p A \, G$$

Call a table **reachable** when each of its columns is a sum of multiples of the columns of $Y$. A table has **at most `k` layers** when it is a sum of at most `k` tables of the form (one column) times (one row).

Let $T$ be the reachable table with at most `k` layers that is closest to $A$, so that $\sum_{ij} (A_{ij} - T_{ij})^2$ is as small as possible. The shop wants to know

- the `k` strengths (singular values) of $T$, largest first, with zeros at the end if there are fewer
- the share that is lost, $\sum_{ij} (A_{ij} - T_{ij})^2 \; / \; \sum_{ij} A_{ij}^2$

**Write `sketch_layers(A, G, p, k)`** and return the array of `k` strengths and the lost share. For a table of zeros the share is 0.

The first program of the shop computed $Y$ exactly as it is written. With more passes its answers got worse: all columns of $Y$ came out pointing the same way. The formula tells which $T$ is meant; how you get there is up to you. This $T$ is not the best table of `k` layers without the word reachable.

The albums in the tests are small, and every ready call of `np.linalg` is allowed, those that square up columns or find strengths too.
