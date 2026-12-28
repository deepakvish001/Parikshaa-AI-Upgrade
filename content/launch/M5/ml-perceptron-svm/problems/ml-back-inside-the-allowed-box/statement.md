A village keeps a common grain day. Each family is a **giver** ($y_i = 1$) or a **taker** ($y_i = -1$). Family $i$ wishes to move $v_i$ quintals. The wish may be more than its limit $C_i$, or even below 0. The office fixes the real amounts $a_i$. Three rules must hold:

- each amount fits its family: $0 \le a_i \le C_i$
- what is given is what is taken: $\sum_{i=1}^{n} y_i\,a_i = 0$
- all grain goes over one scale, and the scale can handle only $B$ quintals, given and taken together: $\sum_{i=1}^{n} a_i \le B$

A family minds a change by its own weight $c_i > 0$. The office wants the smallest total annoyance

$$\frac{1}{2}\sum_{i=1}^{n} c_i\,(a_i - v_i)^2$$

**Write `settle(v, c, C, y, B)`.** The first four are 1-D arrays of length `n`, and `B` is a number. Return the array of the best amounts. There is always exactly one best answer. Do not change the inputs.

The same step keeps the multipliers of a classifier legal while it is trained: they must stay in a box, and their signed sum must stay 0.

`n` can be 40000, so a method that looks at all families again for each possible answer is too slow. A step-by-step method that only comes near the answer must come within `0.000001` for every family.
