Add `+` and `*` with their backward pass to a small autograd engine.

Each `Entry` has a `value` and a `slope` (how fast the final result changes when this entry changes). Take $r = a + b$ or $r = a \cdot b$, with the slope $s_r$ of $r$ known. Each parent gets its share:

$$s_a^{\text{new}} = s_a + s_r \cdot \frac{\partial r}{\partial a}$$

$$s_b^{\text{new}} = s_b + s_r \cdot \frac{\partial r}{\partial b}$$

Here $\frac{\partial r}{\partial a}$ is how fast $r$ changes when only $a$ changes.

**Finish `__add__` and `__mul__` of the class `Entry`.** Each returns a new `Entry` with the right `value`, with `parents` `(self, other)` and with a function `push`.

`push()` takes no arguments. It reads the slope the result has **at that moment** and **adds** the shares to the slopes of the two parents, keeping what was there. The two parents may be the same entry, as in `x * x`; then it gets both shares.

The program around your class first makes all results, then sets their slopes, and only then calls each `push` once.
