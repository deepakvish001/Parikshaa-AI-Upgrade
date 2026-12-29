Put each new mango in the crate whose centre is nearest, after standardising the measurement columns.

**Write `pick_crates(known, crate, new)`.** `known` `(n, d)`, `crate` `n` whole numbers `0` to `k - 1` (every crate non-empty), `new` `(m, d)`.

1. For each column take mean $\mu$ and spread $\sigma$ from **known** mangoes only; $\sigma^2$ is the average of $(x - \mu)^2$ (divide by `n`).
2. Change every value, known or new, to $(x - \mu) / \sigma$. A column where all known mangoes have the **same value** is left out completely.
3. A crate's centre is the mean of the changed rows of its known mangoes.
4. A new mango goes to the nearest centre by $\sqrt{\sum_j (z_j - c_j)^2}$, $z$ its changed row, $c$ the centre.

**Return two arrays of length `m`:** the crate and the distance to its centre. Distances differing by less than `0.000000001` are equal; smallest crate number wins. If all columns are left out, all distances are 0. Do not change the inputs.
