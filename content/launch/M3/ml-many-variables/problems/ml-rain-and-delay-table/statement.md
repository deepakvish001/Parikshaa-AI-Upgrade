From a table of counts, return the joint table, both marginals and the conditional table by row.

Row $i$ is a rain level, column $j$ a delay level, $n_{ij}$ the days with both, $N$ all days.

$$P(i, j) = \frac{n_{ij}}{N} \qquad P(j \mid i) = \frac{n_{ij}}{\sum_{k} n_{ik}}$$

(the sum runs over all columns of row $i$).

**Write `rain_tables(counts)`.** `counts` is a 2-D integer array `r` × `c`.

**Return four arrays, in this order:**

1. joint (`r` by `c`);
2. row shares (`r` values);
3. column shares (`c` values);
4. delay given rain (`r` by `c`).

A rain level never seen gives an all-`0` row in the last table. Do not change the input. The surrounding program reads the cases and prints the results.
