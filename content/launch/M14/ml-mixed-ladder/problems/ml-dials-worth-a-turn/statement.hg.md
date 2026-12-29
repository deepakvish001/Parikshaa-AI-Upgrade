Ridge regression mein har column ki alag penalty hai. Validation error aur har penalty se uska exact slope nikaalo.

**`dial_slopes(X, y, X2, y2, k)` likho.** `X` `(n, d)`, `X2` `(m, d)`, baaki 1-D. Column $j$ ka dial $k_j$ hai, jo $e^{k_j} w_j^2$ charge karta hai; base $b$ par charge nahi. Training `X`, `y` par ye minimise karne wale $w$, $b$ chunti hai:

$$\frac{1}{n} \sum_{i=1}^{n} (w \cdot x_i + b - y_i)^2 + \sum_{j=1}^{d} e^{k_j} w_j^2$$

`X2`, `y2` par **mark**, bina charge (kam behtar):

$$S = \frac{1}{m} \sum_{i=1}^{m} (w \cdot x_i + b - y_i)^2$$

**Mark $S$ aur `d` slopes ka array return karo**

$$\frac{\partial S}{\partial k_j}$$

yaani sirf dial $j$ thoda ghumane aur $w$, $b$ phir se chunne par mark kitni tezi se badalta hai. Rounding tak exact hone chahiye, aur `d` bada ho sakta hai. Inputs ko mat badalna.
