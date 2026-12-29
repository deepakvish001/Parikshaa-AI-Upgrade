Spend a budget exactly with the smallest weighted squared complaint, and give the price of one more rupee.

There are `n` items. Item $i$ is wished at $a_i$ kilos, costs $c_i$ rupees a kilo and has weight $w_i$. Buying $x_i$ kilos gives

$$M(x) = \sum_i w_i (x_i - a_i)^2$$

Among all $x$ with $\sum_i c_i x_i = B$ exactly, find the one with the **smallest** $M$. An $x_i$ may exceed the wish or be below 0 (stock returned at the same rate).

With $V(B)$ this smallest value,

$$\text{price} = \frac{dV}{dB}$$

It is below 0 when more money would help.

**Write `split_budget(a, c, w, B)`.** `a`, `c`, `w` are float arrays of length `n` and `B` is a float.

**Return three things: the best `x` (length `n`), the price, and $V(B)$.**

There can be 25000 items, so an item by item table does not fit in memory. The answer has a short formula; work it out on paper. Do not change the inputs. The surrounding program reads the cases and prints the results.
