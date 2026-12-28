A hostel mess buys `n` items. It wishes for $a_i$ kilos of item $i$, which costs $c_i$ rupees a kilo. The month's budget $B$ must be spent **exactly**, and it is usually not what the wish list costs. If the mess buys $x_i$ kilos, the students' complaint is

$$M(x) = \sum_i w_i (x_i - a_i)^2$$

The weight $w_i$ is large for items they care about. Too much is as bad as too little. Among all $x$ with $\sum_i c_i x_i = B$, find the one with the **smallest** complaint. An $x_i$ may be more than the wish, and it may even be below 0: then the mess gives stock back to the shop at the same rate.

Let $V(B)$ be this smallest complaint for the budget $B$. The **price** is its slope,

$$\text{price} = \frac{dV}{dB}$$

It tells how fast the smallest complaint changes for each extra rupee of budget. It is below 0 when more money would help.

**Write `split_budget(a, c, w, B)`.** `a`, `c` and `w` are float arrays of length `n` and `B` is a float. Return three things: the best `x` as an array of length `n`, the price, and the smallest complaint $V(B)$.

There can be 25000 items, so a table of item against item does not fit in memory. Work on paper first: the answer has a short formula. Do not change the inputs. The program around your function reads the cases and prints the results.
