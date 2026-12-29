For many ridge penalties, find the leave-one-out mean squared miss and the largest miss: hide **one** row, learn from all others, guess the hidden one.

For penalty $\lambda$ and hidden row $i$, find the base $b$ and weights $w$ that make this smallest (the base pays no penalty, and the penalty is the same number however many rows are left):

$$\sum_{j \ne i} (y_j - b - x_j \cdot w)^2 + \lambda \|w\|^2$$

Here $x_j$ is row $j$ of `X`, $y_j$ its target and $\|w\|^2$ the sum of squared weights. The **miss** of row $i$ is $m_i = y_i - b - x_i \cdot w$, with this $b$ and $w$, which have never seen row $i$. For every penalty you need

$$\frac{1}{n} \sum_{i=1}^{n} m_i^2 \qquad \text{and} \qquad \max_i |m_i|$$

**Write `leave_one_out(X, y, lams)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `lams` holds `L` penalties. **Return an array of shape `(L, 2)`**: for each penalty, in order, the mean squared miss and the largest size of a miss. Do not change the inputs.

With 1,000 rows and 200 penalties there are 200,000 models. There is no time to learn them one by one.
