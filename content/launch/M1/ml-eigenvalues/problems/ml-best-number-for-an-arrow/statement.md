For every vector $v$, find the number $\mu$ that makes $\mu v$ closest to $Av$.

`A` is a fixed `n × n` table. The **gap** of a number $\mu$ is the length of the error:

$$\text{gap}(\mu) = \|Av - \mu v\| = \sqrt{\sum_{i=0}^{n-1} \left((Av)_i - \mu \cdot v_i\right)^2}$$

**Write `best_numbers(A, V)`.** `A` is an `n × n` float array, not always equal to its transpose. `V` is an `m × n` float array with **one vector in each row**; entries may be negative.

**Return two arrays of length `m`:** the $\mu$ with the smallest gap for each vector, and those gaps.

- $\mu$ can be any real number, also negative.
- For a vector of `n` zeros every number has gap 0. Give `0` and `0` for it.
- There can be 20000 vectors in one call, so an `m × m` table does not fit in memory.

Work out the best $\mu$ on paper first: for one vector, the squared gap is a simple curve in $\mu$. The surrounding program reads the cases and prints the results.
