Draw $n$ jetties as points in the plane from only the table $D$ of rowing times between them.

**1. Square and centre.** $A_{ij} = D_{ij}^2$, $r_i$ the average of row $i$ of $A$, $g$ the average of all of $A$:

$$B_{ij} = -\frac{1}{2} \left( A_{ij} - r_i - r_j + g \right)$$

**2.** Take the two largest eigenvalues $\lambda_1 \ge \lambda_2$ of $B$ with unit eigenvectors $v_1$, $v_2$. Jetty $i$ is at

$$\left( \sqrt{\lambda_1} \, v_{1i}, \ \sqrt{\lambda_2} \, v_{2i} \right)$$

An eigenvalue that is at most `1e-6` counts as 0, also when it is negative: its whole column is 0. With one jetty both numbers are 0.

**Sign rule:** in each eigenvector the entry with the largest absolute value is positive. Absolute values less than `1e-9` apart are equal, and then the **first** jetty decides.

**3.** The worst error is the largest $|D_{ij} - \text{distance on the map}|$ over all pairs.

**Write `draw_map(D)`.** `D` is a 2-D float array of shape $(n, n)$, symmetric, with zero diagonal. **Return the map**, shape $(n, 2)$, **and the worst error**. Do not change `D`. In every test a used eigenvalue is clearly apart from the others.
