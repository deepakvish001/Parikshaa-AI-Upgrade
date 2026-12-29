Contingency table ka chi-square statistic nikaalo aur sabse ajeeb cell dhundo.

Rows cities hain aur columns cuisines, `r` × `c`. $R_i$, $C_j$ row aur column totals aur $N$ kul total ho to expected count:

$$E_{ij} = \frac{R_i \cdot C_j}{N}$$

aur observed $O_{ij}$ ke saath:

$$S = \sum_{i,j} \frac{(O_{ij} - E_{ij})^2}{E_{ij}} \qquad df = (r' - 1)(c' - 1)$$

**Total 0 wali rows aur columns chhod do.** $r'$, $c'$ bachne wali hain.

Har cell ka standardised residual:

$$d_{ij} = \frac{O_{ij} - E_{ij}}{\sqrt{E_{ij} \left(1 - \frac{R_i}{N}\right) \left(1 - \frac{C_j}{N}\right)}}$$

**`link_in_table(table)` likho.** `table` shape `(r, c)` ka integer array hai.

**`S`, `df`, sabse bade $|d_{ij}|$ wale cell ki row aur column, aur wo $d_{ij}$ sign ke saath return karo.** Indices 0 se, **di hui table me**. `0.000000001` (1e-9) ke andar wale size barabar; sabse chhoti row, phir column lo. Ek hi row ya column bache to `0, 0, -1, -1, 0` return karo. Input ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
