A station master sorts every day of the monsoon into a table of counts. Row $i$ is a rain level, column $j$ is a delay level, and $n_{ij}$ is the number of days that had both. $N$ is the number of all days in the table.

From the counts he wants four things:

- the **joint** table: the share of all days that fall in each cell;
- the **row shares**: for each rain level, its share of all days;
- the **column shares**: for each delay level, its share of all days;
- the **delay given rain** table: among the days with rain level $i$ only, the share that had delay level $j$.

$$P(i, j) = \frac{n_{ij}}{N} \qquad P(j \mid i) = \frac{n_{ij}}{\sum_{k} n_{ik}}$$

The sum below the second line runs over all columns $k$ of row $i$.

**Write `rain_tables(counts)`.** `counts` is a 2-D integer array with `r` rows and `c` columns. Return four arrays in this order: joint (`r` by `c`), row shares (`r` values), column shares (`c` values), delay given rain (`r` by `c`). If a rain level was never seen, its whole row in the last table is `0`. Do not change the input.

The program around your function reads the cases and prints the results.
