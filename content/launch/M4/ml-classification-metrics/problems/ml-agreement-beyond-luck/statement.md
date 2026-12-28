In Yavatmal a plant doctor and a phone app both name the disease in the same photos of cotton leaves. Most leaves are healthy, so the two agree often even when the app only says "healthy" out of habit. We want to know how much of the agreement is more than luck.

The table $C$ has $K$ rows and $K$ columns: $C_{ij}$ is the number of photos the doctor called $i$ and the app called $j$. Let $N$ be the sum of the whole table, $r_k$ the sum of row $k$ and $c_k$ the sum of column $k$. Then

$$a = \frac{\sum_k C_{kk}}{N} \qquad e = \frac{\sum_k r_k c_k}{N^2}$$

Here $a$ is the share of photos on which they agree, and $e$ the share on which they would agree by luck if each kept its own habits. Two well-known measures compare them:

$$\text{kappa} = \frac{a - e}{1 - e} \qquad \text{mcc} = \frac{a - e}{\sqrt{\left(1 - \sum_k \frac{r_k^2}{N^2}\right)\left(1 - \sum_k \frac{c_k^2}{N^2}\right)}}$$

A measure whose denominator is 0 is stated to be `0`.

**Write `beyond_luck(table)`.** `table` is a $K \times K$ integer array. Return the three numbers $a$, kappa and mcc. Do not change the table.

The program around your function reads the cases and prints the results. The tables come from years of photos, so the counts can be large.
