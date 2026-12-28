In an X-ray room a network says "fracture". The doctor asks: which part of the picture made you say that? The answer is a heat map, and there are two ways to draw it.

The last layer of the network gives `maps` of shape $(K, h, w)$: channel, row, column; call channel $k$ of it $A_k$. Each channel is averaged over its $h \cdot w$ cells to $z_k$, and a table of weights $W$ of shape $(M, K)$ with a bias for each class gives one score for each of the $M$ classes. The scores become chances:

$$s_m = b_m + \sum_{k} W[m, k] \cdot z_k, \qquad p_m = \frac{e^{s_m}}{\sum_{j} e^{s_j}}$$

The doctor asks about class $c$; it need not be the most likely one.

**Map 1** uses the weights of the class: $\; S_1 = \sum_k W[c, k] \cdot A_k$.

**Map 2** uses gradients. Let $a_k$ be the **mean over all cells** $(i, j)$ of $\dfrac{\partial \ln p_c}{\partial A_k[i, j]}$. Then $S_2 = \sum_k a_k \cdot A_k$.

Finish each of the two tables in the same way, in this order:

1. replace negative cells by 0;
2. enlarge to `height` rows and `width` columns: the new row $Y$ reads the old row position $y = (Y + 0.5) \cdot h / \text{height} - 0.5$, held inside $0 \dots h - 1$, columns likewise, and mixes the nearest cells linearly;
3. divide by the largest number of the enlarged table. A table that is 0 everywhere stays 0.

At last compare the two finished maps $P$ and $Q$: `agree` $= \sum \min(P, Q) \, / \sum \max(P, Q)$, cell by cell, or 1 when both maps are 0 everywhere.

**Write `where_it_looked(maps, W, b, c, height, width)`.** Return map 1, map 2 and `agree`. Do not change the inputs. Step 2 is ready in the starter as `enlarge(table, height, width)`.

Take care: scores can lie thousands apart. A chance may be so close to 1 that the computer stores exactly 1, but its true gradient is still not 0, and map 2 must show it. The program around your function reads the cases and prints the results.
