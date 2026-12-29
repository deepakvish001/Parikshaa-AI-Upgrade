For each travel plan, compute the asymptotic variance of the visit average and compare it with independent sampling.

`k` areas have values $f_i$. Each plan $p$ is a whole number table $F$: after area $i$ the next is $j$ (maybe $i$) with probability

$$P_{ij} = \frac{F_{ij}}{w_i}, \qquad w_i = \sum_j F_{ij}$$

Each column of $F$ has the same sum as the row with the same number, and all plans in a case share the row sums $w_i$, so every plan has stationary shares $\pi_i = w_i / \sum_j w_j$. Every area reaches every other; the first area is drawn from $\pi$.

With $M_n$ the average of the first $n$ notes, $v = \lim n \cdot \text{Var}(M_n)$ (it can be 0). Independent draws would give $s^2 = \sum_i \pi_i (f_i - \bar f)^2$, $\bar f = \sum_i \pi_i f_i$. Define $c = v / s^2$.

**Write `worth_of_days(F, f)`.** `F` has shape `(m, k, k)`, `f` `(k,)`.

**Return the array of the `m` values $v$, the array of $c$, and the index of the best plan:** the **first** whose $c$ is at most `0.000001` above the smallest. Give exact limits, not large-$n$ values.
