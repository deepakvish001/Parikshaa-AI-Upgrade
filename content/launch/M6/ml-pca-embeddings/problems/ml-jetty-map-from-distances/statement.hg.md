Sirf jetties ke beech rowing time ki table $D$ se $n$ jetties ko plane ke points banao.

**1. Square aur centre.** $A_{ij} = D_{ij}^2$, $r_i$ $A$ ki row $i$ ka average, $g$ poore $A$ ka average:

$$B_{ij} = -\frac{1}{2} \left( A_{ij} - r_i - r_j + g \right)$$

**2.** $B$ ke do sabse bade eigenvalues $\lambda_1 \ge \lambda_2$ aur unit eigenvectors $v_1$, $v_2$ lo. Jetty $i$ yahan hai:

$$\left( \sqrt{\lambda_1} \, v_{1i}, \ \sqrt{\lambda_2} \, v_{2i} \right)$$

Zyada se zyada `1e-6` wala eigenvalue 0, maana jaata hai, negative ho tab bhi: uska poora column 0. Ek hi jetty ho to dono numbers 0.

**Sign rule:** har eigenvector mein sabse bade absolute value wali entry positive ho. `1e-9` se kam farak wali absolute values barabar, tab **pehli** jetty tay karti hai.

**3.** Worst error saare jodon par sabse bada $|D_{ij} - \text{distance on the map}|$ hai.

**`draw_map(D)` likho.** `D` $(n, n)$ shape ka symmetric 2-D float array hai, diagonal zero. **Map**, shape $(n, 2)$, **aur worst error return karo**. `D` mat badalna. Har test mein use hua eigenvalue baakiyon se saaf alag hai.
