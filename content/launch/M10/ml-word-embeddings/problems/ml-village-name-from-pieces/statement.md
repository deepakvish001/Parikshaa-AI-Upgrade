A post office has a learned vector for each village name it knows. Today letters arrive with names it has never seen. A new name still shares **pieces** with old ones, so it can get a vector too.

**Pieces.** Put `<` before the name and `>` after it. Take every run of neighbouring characters whose length is from `lo` to `hi`, both included, at every start. A run that appears twice counts twice. The whole marked name is a piece too when its length fits.

**Buckets.** Each piece owns one row of the table `buckets`, which has $B$ rows. The ready function `bucket_of(piece, B)` gives the row number. Two pieces may share a row.

**The vector of a name.** Let $k$ be the number of its pieces, $r_1, \ldots, r_k$ their rows and $o$ the own vector of the name.

$$v = \frac{r_1 + \ldots + r_k + o}{k + 1} \quad \text{(known name)} \qquad v = \frac{r_1 + \ldots + r_k}{k} \quad \text{(new name)}$$

A new name with $k = 0$ gets all zeros.

**Nearest name.** Compare $v$ with the vectors of the known names, **built by the same rule**. Use the cosine

$$\cos(v, w) = \frac{v \cdot w}{\|v\| \, \|w\|}$$

It is 0 when either length is 0. A known name is never compared with itself. Cosines within `0.000000001` of the largest are equal; then the known name with the smallest place wins.

**Write `read_names(names, own, buckets, lo, hi, queries)`.** `names` is a list of $V$ different words, `own` is $V \times d$, `buckets` is $B \times d$, `queries` is a list of $Q$ words. Return four arrays: the vectors ($Q \times d$), the piece counts, the place of the nearest known name (from 0) and its cosine. Do not change the inputs.
