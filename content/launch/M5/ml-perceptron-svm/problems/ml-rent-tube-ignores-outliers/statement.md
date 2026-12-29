Learn a rent rule $w \cdot x + b$ that is not spoiled by typing mistakes: up to one row in ten has a rent that is far too high or far too low.

A flat is a row $x$ of $d$ numbers with monthly rent $y$ in thousand rupees. The cost forgives every miss up to `tube` ($\epsilon$) and charges only the part above it:

$$\text{cost}(w, b) = \sum_{i=1}^{n} \max(0,\ |y_i - (w \cdot x_i + b)| - \epsilon)$$

**Write `fair_rents(X, y, tube, X_new)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `X_new` shape `(q, d)`. **Return a 1-D array** with your rent for each row of `X_new`, in order. Do not change the inputs.

**The bar:** your rents $p_j$ need not match digit by digit, and any method is allowed. The judge holds the rents $r_j$ of its own rule, which has the smallest cost above on the same rows. You pass a case when your average miss is at most two tubes:

$$\frac{1}{q}\sum_{j=1}^{q} |p_j - r_j| \le 2\,\epsilon$$

Every case must pass. The columns have very different sizes: one may go up to 2000 and another only up to 5. The usual line with the smallest **squared** misses does not reach this bar.
