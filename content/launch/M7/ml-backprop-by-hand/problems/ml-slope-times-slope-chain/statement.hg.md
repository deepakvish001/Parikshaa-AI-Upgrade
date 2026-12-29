`x` par ek-number wale operations ki chain chalao, aur har stage par output ka slope nikaalo.

Step $i$ ke baad number $v_i$ hai, $v_0 = x$ aur output $y = v_k$. Step ka ek naam aur number `c` hai (na lage to 0); $v$ usme aane wala number:

- `add`: $v + c$
- `times`: $c \cdot v$
- `square`: $v^2$
- `relu`: $\max(0, v)$, theek 0 par slope 0
- `sigmoid`: $\frac{1}{1 + e^{-v}}$
- `exp`: $e^v$

**Stage $i$ ka slope** hai

$$g_i = \frac{\partial y}{\partial v_i}$$

**`chain_slopes(x, steps)` likho.** `steps` pairs `(name, c)` ki list hai. **Output $y$ aur list** $g_0, g_1, \ldots, g_k$ (`k + 1` slopes, input se output tak) **return karo**.
