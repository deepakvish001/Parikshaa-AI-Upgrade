In a pottery class the day's earning is made from many small sums and products. The teacher asks: if this one number were a little larger, how much would the earning change? That rate is called the **slope** of the number, and it is worked out from the end to the start.

Each `Entry` has a `value` and a `slope` (how fast the final result changes when this entry changes). Take $r = a + b$ or $r = a \cdot b$, and say the slope $s_r$ of $r$ is known. Then each parent gets its share:

$$s_a^{\text{new}} = s_a + s_r \cdot \frac{\partial r}{\partial a}$$

$$s_b^{\text{new}} = s_b + s_r \cdot \frac{\partial r}{\partial b}$$

Here $\frac{\partial r}{\partial a}$ is how fast $r$ changes when only $a$ changes.

**Finish `__add__` and `__mul__` of the class `Entry`.** Each returns a new `Entry` with the right `value`, with `parents` `(self, other)` and with a function `push`. `push()` takes no arguments. When it is called it reads the slope that the result has **at that moment** and **adds** the shares to the slopes of the two parents. What was in those slopes before stays in. The two parents may be the same entry, as in `x * x`; then it gets both shares.

The program around your class first makes all results, then sets their slopes, and only then calls each `push` once.
