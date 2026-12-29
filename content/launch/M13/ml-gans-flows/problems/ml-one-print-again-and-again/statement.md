A generator should make $k$ designs in equal numbers. Measure how many of them a batch covers and how far it is from an even mix.

**Write `variety(x, centres, spread, r)`.** `x` `(n, d)`: the prints. `centres` `(k, d)`: design $j$ has centre $c_j$. `spread` `(k,)`: its standard deviation $s_j$. `r` is a float.

1. Each print $x_i$ belongs to the design with the nearest centre (plain Euclidean distance); ties: lowest index. Spreads play no part here.
2. The print is **good** when $\|x_i - c_j\| \le r \cdot s_j$ for its design $j$. A print exactly on the line is good.
3. A design is **covered** when it has at least one good print.
4. With $g_j$ good prints of design $j$, $G$ good prints in all and $p_j = g_j / G$:

$$\text{KL} = \sum_{j=1}^{k} p_j \log \frac{p_j}{1/k}$$

A design with $p_j = 0$ adds 0. `log` is natural. If no print is good, return $\log k$, the worst value.

**Return $G$, the number of covered designs, and KL**, in this order. Do not change the inputs.
