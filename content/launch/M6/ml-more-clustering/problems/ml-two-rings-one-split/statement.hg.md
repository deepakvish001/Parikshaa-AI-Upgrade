Birds ki awaazein feature space ke points hain. Ek species doosri ke **chaaron taraf** ghera bana sakti hai, isliye koi seedhi line aur koi do centres unhe alag nahi kar sakte. Hum unhe is se baantte hain ki kaun kiske jaisa hai.

Awaaz $x_i$ aur $x_j$ ki similarity ye hai:

$$w_{ij} = \exp\left(-\frac{\|x_i - x_j\|^2}{2 \cdot \text{width}^2}\right), \quad w_{ii} = 0$$

Ek awaaz ki kul similarity $d_i = \sum_j w_{ij}$ hai. Inse symmetric matrix $L$ banao, jahan $I$ identity matrix hai:

$$L_{ij} = I_{ij} - \frac{w_{ij}}{\sqrt{d_i d_j}}$$

Maan lo $\lambda$ is $L$ ki **doosri sabse chhoti** eigenvalue hai aur $v$ uska eigenvector. Jin awaazon ke $v_i$ ka sign ek hai, wo ek group hain. Awaaz `0` ke group ko label `0` milta hai, doosre ko label `1`.

Baant ki **price** batati hai ki jo kata, wo har group ke paas jo hai uske muqable kitna hai:

$$\text{price} = \frac{\text{cut}}{\text{vol}_0} + \frac{\text{cut}}{\text{vol}_1}$$

Yahan $\text{cut}$ un saare pairs ke $w_{ij}$ ka sum hai jinme $i$ group 0 mein aur $j$ group 1 mein hai, aur $\text{vol}_g$ group $g$ ke $d_i$ ka sum hai.

**`split_calls(X, width)` likho.** `X` shape `(n, d)` ka float array hai. Integer labels, $\lambda$ aur price return karo. `X` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
