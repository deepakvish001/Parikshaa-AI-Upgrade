A network that picks one of `c` classes gives a table of scores `Z` of shape `(n, c)`, one row per example. Training needs the **log share** of every class: the natural log of its softmax share.

$$L_{ik} = \log \frac{\exp(Z_{ik})}{\sum_{j} \exp(Z_{ij})}$$

Here $Z_{ik}$ is the score of class $k$ in row $i$, and $j$ runs over all classes of that row.

A score may be as large as 10000 or as small as -10000. A class that is **not allowed** in a row has the score `-inf`. It takes no share, and its log share is `-inf`. Every other log share is an ordinary finite number, and it must be printed as one.

The array `y` of shape `(n,)` holds the right class of each row, counted from 0. The right class is always allowed. The **mean loss** is

$$\text{loss} = -\frac{1}{n} \sum_{i} L_{i, y_i}$$

where $y_i$ is the right class of row $i$.

**Write `log_shares(Z, y)`.** Return the table $L$ of shape `(n, c)` and the mean loss. Do not change the inputs.

The program around your function reads the cases and prints the results.
