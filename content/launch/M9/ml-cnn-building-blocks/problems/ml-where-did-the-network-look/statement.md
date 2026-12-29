Build two heat maps showing which part of a picture drove class $c$, and compare them.

The last layer gives `maps` $(K, h, w)$; channel $k$ is $A_k$. Each channel is averaged over its $h \cdot w$ cells to $z_k$, and weights $W$ $(M, K)$ with a bias give scores and chances:

$$s_m = b_m + \sum_{k} W[m, k] \cdot z_k, \qquad p_m = \frac{e^{s_m}}{\sum_{j} e^{s_j}}$$

Class $c$ need not be the most likely.

**Map 1:** $\; S_1 = \sum_k W[c, k] \cdot A_k$.

**Map 2:** let $a_k$ be the **mean over all cells** $(i, j)$ of $\dfrac{\partial \ln p_c}{\partial A_k[i, j]}$. Then $S_2 = \sum_k a_k \cdot A_k$.

Finish each map in this order:

1. replace negative cells by 0;
2. enlarge to `height` × `width`: new row $Y$ reads old position $y = (Y + 0.5) \cdot h / \text{height} - 0.5$, clamped to $0 \dots h - 1$, columns likewise, mixing nearest cells linearly;
3. divide by the largest number; an all-zero table stays 0.

Compare the finished $P$, $Q$: `agree` $= \sum \min(P, Q) \, / \sum \max(P, Q)$, or 1 when both are all 0.

**Write `where_it_looked(maps, W, b, c, height, width)`.** Return map 1, map 2 and `agree`. Do not change the inputs. Step 2 is ready as `enlarge(table, height, width)`.

Scores can lie thousands apart. A chance may be stored as exactly 1, but its true gradient is still not 0, and map 2 must show it.
