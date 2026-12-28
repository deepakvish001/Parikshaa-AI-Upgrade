A choir has `p` singers and `q` songs. Table `A` has `p` rows and `q` columns: $A_{ij}$ is the hours singer $i$ worked on song $j$. Table `B` has `q` rows and `p` columns: $B_{ji}$ is the rupees an hour that singer $i$ gets for song $j$. A number below zero is a correction.

In the product $AB$, a table of `p` rows and `p` columns, place $(i, i)$ is the full pay of singer $i$. The other places mix one singer's hours with another singer's rate, and nobody needs them. The office wants only the total pay, the sum of the middle line, called the **trace**:

$$\text{total} = \sum_{i=1}^{p} (AB)_{ii}$$

First work out on paper which numbers of `A` and `B` meet in this sum. Then count multiplications:

- making all of $AB$ takes $p \cdot p \cdot q$ of them
- the total alone needs far fewer: only those that give a part of some singer's pay

**Write `total_pay(A, B)`.** `A` is a `(p, q)` and `B` a `(q, p)` float array. Return the total and how many multiplications are **saved** (the first count minus the second), as a whole number. With 60000 singers the full product would need about 29 GB, so do not make it.
