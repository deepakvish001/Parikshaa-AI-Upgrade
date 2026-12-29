Repair a nearest-record classifier that scales each measurement by its **standard deviation in the records**. For a plant $q$ and record $x_i$:

$$r_i = \sqrt{\sum_{j:\ s_j > 0} \left(\frac{q_j - x_{ij}}{s_j}\right)^2}, \qquad s_j = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_{ij} - \bar x_j)^2}$$

Here $\bar x_j$ is the mean of measurement $j$ over the `n` records and $s_j$ its standard deviation (divide by `n`). A measurement with $s_j = 0$ is left out.

The program runs without an error, but:

- A plant checked **alone** gets the same name whatever its size.
- The same plant gets **different names** when checked together with different other plants.

**Repair `name_plants(X, name, Q)`.** `X` is an integer array of shape `(n, d)`, `name` has length `n`, and `Q` is an integer array of shape `(m, d)` with `m` plants to be named. For each plant **return the name of its nearest record and the distance $r$**, as two arrays of length `m`. Distances that differ by at most `1e-9` are equal: then the record with the **smallest index** gives the name. If every measurement is left out, all distances are 0. Do not change the inputs.
