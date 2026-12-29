Confusion matrix se accuracy, Cohen's kappa aur multiclass MCC lautao.

$C$ $K \times K$ hai: $C_{ij}$ wo photos jinhe doctor ne $i$ aur app ne $j$ bola. $N$ total, $r_k$ row sums aur $c_k$ column sums ho to:

$$a = \frac{\sum_k C_{kk}}{N} \qquad e = \frac{\sum_k r_k c_k}{N^2}$$

$$\text{kappa} = \frac{a - e}{1 - e} \qquad \text{mcc} = \frac{a - e}{\sqrt{\left(1 - \sum_k \frac{r_k^2}{N^2}\right)\left(1 - \sum_k \frac{c_k^2}{N^2}\right)}}$$

Jis measure ka denominator 0 ho wo `0`.

**`beyond_luck(table)` likho.** `table` $K \times K$ integer array hai.

**$a$, kappa aur mcc return karo.** Table ko mat badalna. Counts bade ho sakte hain. Aas paas ka program cases padhta hai aur results print karta hai.
