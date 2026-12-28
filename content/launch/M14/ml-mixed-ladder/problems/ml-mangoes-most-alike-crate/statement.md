A fruit seller has sorted some mangoes into crates by hand. Each mango has a row of measurements: weight in grams, length in centimetres, sweetness and so on. New mangoes arrive, and each should go to the crate whose mangoes it is most like. But a gram and a centimetre are not the same size of step, so the columns must be made fair first.

**Write `pick_crates(known, crate, new)`.** `known` has shape `(n, d)`, `crate` holds `n` whole numbers from `0` to `k - 1` (every crate has at least one mango) and `new` has shape `(m, d)`.

1. For every column take the mean $\mu$ and the spread $\sigma$ of the **known** mangoes only, with $\sigma^2$ the average of $(x - \mu)^2$ over all `n` of them (divide by `n`).
2. Turn every value $x$, known or new, into $(x - \mu) / \sigma$. A column in which all known mangoes have the **same value** is left out completely, whatever the new mangoes have there.
3. The centre of a crate is the mean of the changed rows of its known mangoes.
4. A new mango goes to the crate with the nearest centre, by the usual distance $\sqrt{\sum_j (z_j - c_j)^2}$, where $z$ is its changed row and $c$ the centre.

Return two arrays of length `m`: the crate and the distance to its centre. Distances that differ by less than `0.000000001` count as equal; then the smallest crate number wins. If every column is left out, all distances are 0.

Do not change the inputs. The program around your function reads the cases and prints the results.
