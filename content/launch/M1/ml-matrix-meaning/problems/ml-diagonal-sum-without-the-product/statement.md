Return the trace of $AB$ without building $AB$, and how many multiplications that saves.

`A` has `p` rows (singers) and `q` columns (songs): $A_{ij}$ is the hours singer $i$ worked on song $j$. `B` has `q` rows and `p` columns: $B_{ji}$ is the hourly rate of singer $i$ for song $j$. A negative number is a correction.

Place $(i, i)$ of $AB$ is the full pay of singer $i$. The total pay is the **trace**, the sum of the middle line:

$$\text{total} = \sum_{i=1}^{p} (AB)_{ii}$$

Count multiplications:

- making all of $AB$ takes $p \cdot p \cdot q$;
- the total alone needs only those that give part of some singer's pay.

**Write `total_pay(A, B)`.** `A` is a `(p, q)` and `B` a `(q, p)` float array.

**Return the total and how many multiplications are saved** (first count minus second), as a whole number.

With 60000 singers the full product needs about 29 GB, so do not make it.
