Rounding every weight of a layer to the nearest mark is simple but wasteful: the errors add up in the output. This section rounds one column at a time and lets the columns that are still free repair the damage. Build it as described.

### Setup

A linear layer has a weight matrix $W$ of shape $(r, d)$ and gives the output $W x$ for an input $x$. $X$ has shape $(n, d)$; each row is one input seen while the layer was running. A rounded matrix $Q$ is judged by the mean squared change of the outputs on these inputs:

$$E(Q) = \frac{1}{n \cdot r} \sum_{a=1}^{n} \sum_{i=1}^{r} \left( \sum_{j=1}^{d} X_{aj} \cdot (W_{ij} - Q_{ij}) \right)^2$$

Here $W$ is always the matrix as it was given.

### Method

**Marks.** Each row of $W$ has its own $2^b$ marks, where $b$ is the number of bits. Let $lo$ be the smaller of 0 and the row's smallest weight, and $hi$ the larger of 0 and the row's largest weight. Then

$$s = \frac{hi - lo}{2^b - 1}, \qquad z = \text{round}\left(\frac{-lo}{s}\right)$$

A row of zeros gets $s = 1$ and $z = 0$. A number $w$ gets the code $c = \text{round}(w / s) + z$, moved to 0 if it is below 0 and to $2^b - 1$ if it is above. Its rounded value is $s \cdot (c - z)$. A half is rounded up: $\text{round}(v) = \lfloor v + 0.5 \rfloor$. The marks of all rows are fixed from the given $W$ before anything else happens and never change.

**Curvature.** Let $H = \frac{1}{n} X^\top X$. A column $j$ with $H_{jj} = 0$ is **dead**: set $H_{jj} = 1$ and set the weights of column $j$ to 0. After that, let $\lambda$ be `percent` hundredths of the mean of the $d$ diagonal entries, and add $\lambda$ to each diagonal entry of $H$.

**Rounding.** Work on a copy of the weights, dead columns already 0. Take the columns in the order $j = 0, 1, \dots, d - 1$. Let $P$ be the **inverse of the block of $H$ whose rows and columns are $j, j + 1, \dots, d - 1$**, with $P_{jk}$ its entry for columns $j$ and $k$. For every row $i$, round the present value $w_{ij}$ to $q_{ij}$ with the marks of row $i$, and then move each later weight of the row, $k > j$:

$$w_{ik} \leftarrow w_{ik} - (w_{ij} - q_{ij}) \cdot \frac{P_{jk}}{P_{jj}}$$

### What is reported

The program around your functions prints $\lambda$, the error $E$ of plain rounding (every given weight rounded on its own with the same marks), the error $E$ of the method, and the codes of the method.

**Write three functions, each used by the next:**

- `marks(W, bits)` returns `s` and `z`, both of shape `(r,)`.
- `curvature(X, percent)` returns $H$ with $\lambda$ added, $\lambda$, and `dead`, a boolean array of shape `(d,)`.
- `compress(W, X, bits, percent)` returns $\lambda$, the codes as an integer array of shape `(r, d)`, and `Q`, their rounded values. Do not change the inputs.

`Q` holds the value of the code in dead columns too; as their inputs are 0, they do not count in $E$.
