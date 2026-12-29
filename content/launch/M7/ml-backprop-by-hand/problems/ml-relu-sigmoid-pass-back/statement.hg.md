Activation ke output ka gradient diya hai; uske input scores ka gradient return karo.

- `relu`: $a = \max(0, z)$, theek $z = 0$ par slope 0
- `sigmoid`: $a = \frac{1}{1 + e^{-z}}$

**Incoming gradient** $G = \frac{\partial L}{\partial A}$ hai; chahiye $\frac{\partial L}{\partial Z}$.

**`pass_back(name, Z, G)` likho.** `name` `"relu"` ya `"sigmoid"`. `Z` mein activation se **pehle** ke scores aur `G` incoming gradient, `(n, m)` shape ke float arrays. Har score ke gradient wala `(n, m)` shape ka **array return karo**. Scores size mein 1000 tak ho sakte hain, aur jawab plain number rehna chahiye. Inputs mat badalna.
