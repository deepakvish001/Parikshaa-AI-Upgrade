A food delivery app has `k` areas. A checker visits one area a day and notes its number $f_i$, say the usual delay there. The average of the notes should tell the average over the city.

There are `m` travel plans. Plan $p$ is a table $F$ of whole numbers. After a day in area $i$, the next day is spent in area $j$ (which may be $i$ again) with probability

$$P_{ij} = \frac{F_{ij}}{w_i}, \qquad w_i = \sum_j F_{ij}$$

The next area depends only on today's area. In every table each column has the same sum as the row with the same number, and all plans of a case share the same row sums $w_i$. So with every plan the checker spends the share $\pi_i = w_i / \sum_j w_j$ of the days in area $i$. With every plan each area can be reached from each other one. The first area is drawn with the probabilities $\pi_i$.

Let $M_n$ be the average of the notes of the first $n$ days. All plans give the right mean, but not equally fast: days that follow each other are not independent. As $n$ grows, $n \cdot \text{Var}(M_n)$ settles at one number $v$ for each plan. It can even be 0.

If each day's area were drawn afresh from $\pi$, that number would be the plain variance $s^2 = \sum_i \pi_i (f_i - \bar f)^2$ with $\bar f = \sum_i \pi_i f_i$. So $c = v / s^2$ says **how many days of the plan are worth one fresh look**.

**Write `worth_of_days(F, f)`.** `F` has shape `(m, k, k)` with whole numbers and `f` has shape `(k,)`. Return the array of the `m` values $v$, the array of the `m` values $c$, and the index (from 0) of the best plan: the **first** plan whose $c$ is at most `0.000001` above the smallest $c$. Give the exact limits, not values for some large $n$.
