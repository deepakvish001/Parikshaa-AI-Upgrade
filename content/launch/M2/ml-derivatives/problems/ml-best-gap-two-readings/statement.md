A lab wants the slope of a smooth curve at a point $x$, but it can only take two readings and divide. Every reading may be wrong by up to $\varepsilon$ (`eps`), up or down. There are two plans:

- **forward**: read at $x$ and $x + h$, and divide the difference by $h$;
- **central**: read at $x - h$ and $x + h$, and divide the difference by $2h$.

A large $h$ is bad because the curve bends between the readings. A small $h$ is bad because the reading errors are divided by a small number. The lab knows the largest size $A$ (`m2`) of the curve's second derivative and the largest size $B$ (`m3`) of its third derivative. Then the error of the slope is never more than

$$E_1(h) = \frac{A h}{2} + \frac{2 \varepsilon}{h}$$

for the forward plan, and never more than

$$E_2(h) = \frac{B h^2}{6} + \frac{\varepsilon}{h}$$

for the central plan. The machine can only set $lo \le h \le hi$.

**Write `best_gaps(eps, m2, m3, lo, hi)`.** All five are `float64` arrays of shape `(n,)`, one entry per curve. Return an array of shape `(n, 4)`. The columns are: the allowed `h` with the smallest $E_1$, that smallest $E_1$, the allowed `h` with the smallest $E_2$, that smallest $E_2$. If the error is 0 for every `h`, choose `h = lo`. Do not change the inputs.

Work out the best `h` with a pencil first. Trying many values of `h` is not exact enough.
