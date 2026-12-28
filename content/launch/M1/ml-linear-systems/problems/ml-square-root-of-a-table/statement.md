A music studio records one singer with `n` microphones. The table `S` tells how their noise goes together: $S_{ii}$ is the noise power of microphone $i$, and $S_{ij}$ tells how much microphones $i$ and $j$ hiss in step. So $S_{ij} = S_{ji}$.

A **root** of `S` is an `n × n` table `L` with zeros above the diagonal and **positive** numbers on it, so that $S = L L^\top$. Written out, for all $i, j$

$$S_{ij} = \sum_{m=0}^{n-1} L_{im} \cdot L_{jm}$$

There is never more than one root. Sometimes there is none: either no real noise can have this table, or the noise of one microphone follows exactly from the others. In that case the studio wants to know where it breaks: look at the first `k + 1` rows and columns of `S` alone, for `k = 0, 1, 2, ...`. The first `k` for which this corner has no root is the **stuck row**.

**Write `root_and_mix(S, b)`.** `S` is an `n × n` float array and `b` a 1-D float array of length `n`. Return a pair:

- `(L, w)` when `S` has a root, where `w` is the 1-D array with $S w = b$: the weights for mixing the microphones;
- `(None, k)` when it has none, where `k` is the stuck row, counted from 0.

Rounding can turn a true 0 into something like `1e-15`. So a row is also stuck when the **square** of its diagonal number $L_{kk}$ comes out at most $10^{-9}$ times the largest absolute value in `S`. No test comes near this line.

Everything in NumPy is allowed, `np.linalg` too, but no ready call there names the stuck row. Do not change the inputs. The program around your function reads the cases and prints the results.
