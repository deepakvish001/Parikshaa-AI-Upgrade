A workshop has `m` carpenters and `n` kinds of jobs. `A[i][j]` says by how many minutes carpenter $i$ was slower than planned on job $j$ (a minus means faster). The owner wants to describe the whole table with few numbers:

$$T_{ij} = r_i + c_j + \sum_{l=1}^{k} u_{il} \, v_{jl}$$

- $r_i$ is one number for each carpenter and $c_j$ one number for each job.
- After them come $k$ **layers**. A layer is one list $u$ over the carpenters times one list $v$ over the jobs: some habit that helps in some jobs and hurts in others.

All these numbers may be any real numbers. They are chosen **together**, so that $T$ is as close to `A` as possible, that is with the smallest **leftover**

$$S = \sqrt{\sum_{i, j} (A_{ij} - T_{ij})^2}$$

**Write `closest_table(A, k)`.** `A` is an `(m, n)` float array and `k` a whole number from 0 to $\min(m, n)$. Return the closest table $T$, an `(m, n)` array, and its leftover $S$.

Many choices of $r$, $c$, $u$ and $v$ give the same $T$, so only $T$ is asked. In every test there is just one closest table: the next best choice of layers is clearly worse. With $k = 0$ there are no layers, only $r$ and $c$.
