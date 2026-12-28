A village power office guesses tomorrow's load from the day's notes (heat, wind, market day and so on, `d` columns). The guess for a row $x$ is $w \cdot x + b$: one weight a column and a base $b$.

The machine that picks the weights has one **dial** for every column. A dial at $k_j$ charges $e^{k_j} w_j^2$ for the weight of column $j$. The base is not charged. From `n` past rows `X` with loads `y` the machine always picks the $w$ and $b$ that make this smallest:

$$\frac{1}{n} \sum_{i=1}^{n} (w \cdot x_i + b - y_i)^2 + \sum_{j=1}^{d} e^{k_j} w_j^2$$

The choice is then marked on `m` other rows `X2` with loads `y2`. The mark is the mean of the squared errors there, without any charge, so lower is better:

$$S = \frac{1}{m} \sum_{i=1}^{m} (w \cdot x_i + b - y_i)^2$$

**Write `dial_slopes(X, y, X2, y2, k)`.** `X` has shape `(n, d)`, `X2` has shape `(m, d)`, the others are 1-D. Return the mark $S$ and an array of `d` numbers: for every dial the slope

$$\frac{\partial S}{\partial k_j}$$

that is, how fast the mark changes when dial $j$ alone is turned a little and the machine picks $w$ and $b$ again. The slopes must be exact up to rounding, and `d` can be large. Do not change the inputs. The program around your function reads the cases and prints the results.
