Find the table of the form below that is closest to `A`.

`A[i][j]` says by how many minutes carpenter $i$ was slower than planned on job $j$ (minus means faster), with `m` carpenters and `n` jobs. The wanted table is

$$T_{ij} = r_i + c_j + \sum_{l=1}^{k} u_{il} \, v_{jl}$$

- $r_i$ is one number per carpenter and $c_j$ one per job.
- Then come $k$ **layers**: each is one list $u$ over the carpenters times one list $v$ over the jobs.

All numbers may be any real numbers. They are chosen **together**, so that the **leftover** is smallest:

$$S = \sqrt{\sum_{i, j} (A_{ij} - T_{ij})^2}$$

**Write `closest_table(A, k)`.** `A` is an `(m, n)` float array and `k` a whole number from 0 to $\min(m, n)$.

**Return the closest table $T$, an `(m, n)` array, and its leftover $S$.**

Many choices of $r$, $c$, $u$, $v$ give the same $T$, so only $T$ is asked. In every test there is just one closest table: the next best choice of layers is clearly worse. With $k = 0$ there are only $r$ and $c$.
