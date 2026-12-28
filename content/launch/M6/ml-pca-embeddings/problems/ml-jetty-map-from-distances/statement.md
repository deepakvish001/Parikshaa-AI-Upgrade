A boatman in the Kerala backwaters has no map, only a table: how many minutes he rows between every two jetties, the same both ways. We want to draw the $n$ jetties as points on paper so that the distances on paper match the table.

Let $D_{ij}$ be the time between jetties $i$ and $j$. Do these steps.

**1. Square and centre.** Let $A_{ij} = D_{ij}^2$, let $r_i$ be the average of row $i$ of $A$, and $g$ the average of all of $A$. Then

$$B_{ij} = -\frac{1}{2} \left( A_{ij} - r_i - r_j + g \right)$$

**2. Take the two largest eigenvalues** $\lambda_1 \ge \lambda_2$ of $B$ with their eigenvectors $v_1$ and $v_2$ of length 1. The point of jetty $i$ is

$$\left( \sqrt{\lambda_1} \, v_{1i}, \ \sqrt{\lambda_2} \, v_{2i} \right)$$

An eigenvalue that is at most `1e-6` counts as 0, also when it is negative: its whole column is 0. If there is only one jetty, both numbers are 0.

**Sign rule:** in each of the two eigenvectors the entry with the largest absolute value must be positive. Absolute values less than `1e-9` apart count as equal, and among equal ones the **first** jetty decides.

**3. Check the map.** The worst error is the largest $|D_{ij} - \text{distance on the map}|$ over all pairs.

**Write `draw_map(D)`.** `D` is a 2-D float array of shape $(n, n)$, symmetric, with zeros on the diagonal. Return the map, shape $(n, 2)$, and the worst error. Do not change `D`. In every test an eigenvalue that is used is clearly apart from the others.

The program around your function reads the cases and prints the results.
