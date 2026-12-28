A nursery names a plant by its nearest record. Each record has `d` measurements in different units (height in millimetres, number of leaves, weight in grams), so a difference is counted in **standard deviations of that measurement in the records**. For a plant $q$ and a record $x_i$:

$$r_i = \sqrt{\sum_{j:\ s_j > 0} \left(\frac{q_j - x_{ij}}{s_j}\right)^2}, \qquad s_j = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_{ij} - \bar x_j)^2}$$

Here $\bar x_j$ is the mean of measurement $j$ over the `n` records and $s_j$ its standard deviation (divide by `n`). A measurement with $s_j = 0$ says nothing and is left out.

The program in the editor runs without an error, but the staff complain:

- A plant checked **alone** gets the same name whatever its size.
- The same plant gets **different names** when it is checked together with different other plants.

**Repair `name_plants(X, name, Q)`.** `X` is an integer array of shape `(n, d)`, `name` has length `n`, and `Q` is an integer array of shape `(m, d)` with `m` plants to be named. For each plant return the name of its nearest record and the distance $r$ to it, as two arrays of length `m`. Distances that differ by at most `1e-9` are equal: then the record with the **smallest index** gives the name. If every measurement is left out, all distances are 0. Do not change the inputs.
