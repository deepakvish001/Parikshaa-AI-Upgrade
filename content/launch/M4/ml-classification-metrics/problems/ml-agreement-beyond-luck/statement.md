From a confusion matrix, return accuracy, Cohen's kappa and the multiclass MCC.

$C$ is $K \times K$: $C_{ij}$ photos the doctor called $i$ and the app called $j$. With $N$ the total, $r_k$ row sums and $c_k$ column sums:

$$a = \frac{\sum_k C_{kk}}{N} \qquad e = \frac{\sum_k r_k c_k}{N^2}$$

$$\text{kappa} = \frac{a - e}{1 - e} \qquad \text{mcc} = \frac{a - e}{\sqrt{\left(1 - \sum_k \frac{r_k^2}{N^2}\right)\left(1 - \sum_k \frac{c_k^2}{N^2}\right)}}$$

A measure with denominator 0 is `0`.

**Write `beyond_luck(table)`.** `table` is a $K \times K$ integer array.

**Return $a$, kappa and mcc.** Do not change the table. Counts can be large. The surrounding program reads the cases and prints the results.
