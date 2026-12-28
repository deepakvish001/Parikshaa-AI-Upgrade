A recipe site counts how strongly ingredient $i$ goes with cooking word $j$: that is $X_{ij}$, a table of $R$ rows and $C$ columns. It wants short vectors whose products follow the **logs** of these counts.

Row $w_i$ of `W` and the number $b_i$ belong to ingredient $i$. Row $u_j$ of `U` and the number $c_j$ belong to cooking word $j$. The vectors have $d$ numbers. The loss is

$$J = \sum_{X_{ij} > 0} f(X_{ij}) \left( w_i \cdot u_j + b_i + c_j - \ln X_{ij} \right)^2$$

Cells with $X_{ij} = 0$ take no part at all. The weight, with $M$ for `top` and $\alpha$ for `power`, is

$$f(x) = \left( \frac{x}{M} \right)^{\alpha} \text{ when } x < M, \qquad f(x) = 1 \text{ when } x \ge M$$

**Each step** uses the exact gradient $g$ of $J$ (with the 2 that comes from the square) for `W`, `b`, `U` and `c`, all four from the values **before** the step. Every single number $z$ in them has its own history $h$, which starts at 1. In a step, first the history grows, then the number moves:

$$h \leftarrow h + g^2 \qquad z \leftarrow z - \text{rate} \cdot \frac{g}{\sqrt{h}}$$

The starter holds a teammate's program for this. It runs without errors, but the site reports three complaints:

- very common pairs, far above `top`, rule the whole fit;
- the first step already gives a slightly wrong `U` and `c`, while `W` and `b` are right when no count is above `top`;
- from the second step on, the numbers move further in each step than they should.

**Repair `fit_counts(X, W, b, U, c, top, power, rate, steps)`** (or write it afresh). It returns the list of `steps + 1` losses (before the first step and after each one) and the final `W`, `b`, `U`, `c`. Do not change the inputs.
