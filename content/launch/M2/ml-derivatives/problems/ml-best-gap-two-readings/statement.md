For forward and central differences, find the step `h` between `lo` and `hi` that minimises the error bound.

The slope of a curve at $x$ is estimated from two readings, each wrong by up to $\varepsilon$ (`eps`):

- **forward:** read at $x$ and $x + h$, divide by $h$;
- **central:** read at $x - h$ and $x + h$, divide by $2h$.

With $A$ (`m2`) and $B$ (`m3`) the largest sizes of the second and third derivatives, the error is at most

$$E_1(h) = \frac{A h}{2} + \frac{2 \varepsilon}{h}$$

for forward, and

$$E_2(h) = \frac{B h^2}{6} + \frac{\varepsilon}{h}$$

for central. Only $lo \le h \le hi$ is possible.

**Write `best_gaps(eps, m2, m3, lo, hi)`.** All five are `float64` arrays of shape `(n,)`, one entry per curve.

**Return an array of shape `(n, 4)`** with columns: the allowed `h` with the smallest $E_1$, that $E_1$, the allowed `h` with the smallest $E_2$, that $E_2$. If the error is 0 for every `h`, choose `h = lo`. Do not change the inputs.

Work out the best `h` with a pencil; trying many values is not exact enough.
