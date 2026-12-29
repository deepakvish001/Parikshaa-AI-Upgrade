For each reading `y`, solve $p(x) = y$ with Newton steps kept inside a shrinking interval.

$$p(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_m x^m$$

`y` lies strictly between $p(\text{lo})$ and $p(\text{hi})$; the curve may wave in between. Each search keeps its own interval (starts `lo` to `hi`) and point $x$ (starts `x0`). Repeat exactly `steps` times:

1. Miss $e = p(x) - y$. If $|e| \le 10^{-8}$, this search is finished; its $x$ never changes again.
2. Shrink the interval: if $e$ has the same sign as the miss at the lower end, $x$ becomes the new lower end, otherwise the new upper end.
3. The tangent gives $x - e / p'(x)$. If $p'(x) \ne 0$ and this lies inside the new interval (ends count), go there. Otherwise go to the middle: one **halving**.

**Write `depths_for(c, y, lo, hi, x0, steps)`.** `c` has shape `(m + 1,)`, $c_0$ first; `y` `(n,)`; the rest are numbers.

**Return two arrays of shape `(n,)`:** the points after the last step and the number of halvings of each. Do not change the inputs. Aim to move all searches together with NumPy, without a loop over readings. The surrounding program reads the cases and prints the results.
