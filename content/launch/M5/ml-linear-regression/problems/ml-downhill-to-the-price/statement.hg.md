Gradient descent se price model fit karo. Cycle $i$ ka guess $\hat{y}_i = b + w_1 x_{i1} + \ldots + w_d x_{id}$ hai, clues $x_{ij}$, weights $w_j$ aur base price $b$. **Loss** saari $n$ cycles par average squared miss hai, jahan $y_i$ asli price:

$$L = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

$b = 0$ aur saare $w_j = 0$ se shuru karo. Loss ke slopes hain

$$\frac{\partial L}{\partial b} = \frac{2}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)$$

$$\frac{\partial L}{\partial w_j} = \frac{2}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i) \, x_{ij}$$

Ek **step** har number se, $b$ aur har $w_j$ se, `rate` guna uska apna slope ghatata hai. Ek step ke saare slopes ek hi jagah par, kuch hilne se **pehle**, naape jaate hain.

**`walk_downhill(X, y, rate, steps)` likho.** `X` ka shape `(n, d)` aur `y` ka `(n,)` hai. **Teen cheezein return karo:** `steps` losses ka array, jisme number $k$ step $k$ se theek **pehle** ka loss hai; phir aakhri step ke baad `b`; phir aakhri step ke baad `d` weights ka array.
