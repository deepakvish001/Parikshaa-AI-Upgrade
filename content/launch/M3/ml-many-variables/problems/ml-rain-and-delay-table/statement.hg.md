Counts ki table se joint table, dono marginals aur row wise conditional table lautao.

Row $i$ baarish ka level, column $j$ delay ka level, $n_{ij}$ dono wale din, $N$ kul din.

$$P(i, j) = \frac{n_{ij}}{N} \qquad P(j \mid i) = \frac{n_{ij}}{\sum_{k} n_{ik}}$$

(jod row $i$ ke saare columns par).

**`rain_tables(counts)` likho.** `counts` 2-D integer array `r` × `c` hai.

**Chaar arrays isi order me return karo:**

1. joint (`r` by `c`);
2. row shares (`r` values);
3. column shares (`c` values);
4. baarish diya ho to delay (`r` by `c`).

Jo rain level kabhi na dikha uski aakhri table me poori row `0`. Input ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
