Points ko is par do groups mein baanto ki kaun kis jaisa hai, taaki ek ghere ke andar doosra ghera bhi alag ho sake.

Calls $x_i$, $x_j$ ke liye:

$$w_{ij} = \exp\left(-\frac{\|x_i - x_j\|^2}{2 \cdot \text{width}^2}\right), \quad w_{ii} = 0$$

$d_i = \sum_j w_{ij}$ aur $I$ identity ke saath:

$$L_{ij} = I_{ij} - \frac{w_{ij}}{\sqrt{d_i d_j}}$$

$\lambda$ $L$ ka **doosra sabse chhota** eigenvalue hai aur $v$ uska eigenvector. Jin calls ke $v_i$ ka sign same hai wo ek group. Call `0` ke group ko label `0`, doosre ko `1`.

$$\text{price} = \frac{\text{cut}}{\text{vol}_0} + \frac{\text{cut}}{\text{vol}_1}$$

$\text{cut}$ un jodon par $w_{ij}$ ka jod hai jinme $i$ group 0 mein aur $j$ group 1 mein, aur $\text{vol}_g$ group $g$ par $d_i$ ka jod.

**`split_calls(X, width)` likho.** `X` `(n, d)` shape ka float array hai. **Integer labels, $\lambda$ aur price return karo.** `X` mat badalna.
