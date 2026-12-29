Linear layer ke output ka gradient diya hai; uske weights, bias aur input ke gradients return karo.

$$Z = X W + b$$

`X` ka shape `(n, d_in)`, `W` `(d_in, d_out)`, `b` `(d_out,)` har row mein judta hai, `Z` `(n, d_out)`. Baad ki layers ne `G` bheja, `Z` ke shape ka: $G_{rj} = \frac{\partial L}{\partial Z_{rj}}$. $L$ rows ke saath jo bhi karta hai (sum, mean) wo **pehle se** `G` mein hai.

**`hand_back(X, W, G)` likho. Teen arrays return karo:**

- `dW`, shape `(d_in, d_out)`: $\frac{\partial L}{\partial W_{ij}}$
- `db`, shape `(d_out,)`: $\frac{\partial L}{\partial b_j}$
- `dX`, shape `(n, d_in)`: $\frac{\partial L}{\partial X_{ri}}$

`b` pass nahi hota, kyunki uski values kisi jawab ko nahi badalti.
