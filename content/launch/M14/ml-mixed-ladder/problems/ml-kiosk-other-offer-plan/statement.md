From a log of randomly chosen offers, estimate what a new offer plan would have earned per visit.

**Write `other_plan_earns(kind, offer, chance, money, plan)`.** The first four are 1-D arrays of length `n`: visit $i$ (numbered from 0) has visitor kind $c_i$, offer shown $a_i$, the chance $p_i$ of showing exactly it, and money $r_i$. `plan` `(C, K)`: $P[c, a]$ is the new chance of offer $a$ for kind $c$.

1. Split visits into even and odd numbers. For visit $i$, the guess $g_i[a]$ is the average money of visits in the **other** half with kind $c_i$ and offer $a$. If there are none, it is the average money of the whole other half.
2. The value of visit $i$:

$$v_i = \sum_a P[c_i, a] \cdot g_i[a] + \frac{P[c_i, a_i]}{p_i} \cdot (r_i - g_i[a_i])$$

**Return the average of the `n` values $v_i$ and its standard error**: the standard deviation of the values (divide by $n - 1$) over $\sqrt{n}$.
