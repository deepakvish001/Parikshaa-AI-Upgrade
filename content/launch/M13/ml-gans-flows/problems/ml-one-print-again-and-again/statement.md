A block-printing machine should make $k$ designs in equal numbers. Lately it seems to repeat only a few. Every print is a point in $d$ dimensions, and design $j$ has a known centre $c_j$ and its own spread $s_j$ (a standard deviation).

Check one batch of $n$ prints like this:

1. Each print $x_i$ belongs to the design whose centre is nearest in plain Euclidean distance. If several centres are equally near, take the lowest index. The spreads play no part in this choice.
2. The print is **good** when $\|x_i - c_j\| \le r \cdot s_j$ for its own design $j$, where $r$ is a given number. A print exactly on the line is good.
3. A design is **covered** when it has at least one good print.
4. Let $g_j$ be the number of good prints of design $j$, $G$ the number of all good prints and $p_j = g_j / G$. The distance from an even mix is

$$\text{KL} = \sum_{j=1}^{k} p_j \log \frac{p_j}{1/k}$$

A design with $p_j = 0$ adds 0. `log` is the natural logarithm. If no print is good, return $\log k$, the worst value there is.

**Write `variety(x, centres, spread, r)`.** `x` has shape `(n, d)`, `centres` has shape `(k, d)`, `spread` has shape `(k,)` and `r` is a float. Return $G$, the number of covered designs, and KL, in this order. Do not change the inputs.

The program around your function reads the cases and prints the results.
