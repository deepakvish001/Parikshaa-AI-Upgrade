A hostel has `d` machines: pump, geyser, lift and so on. For one day, $x_i$ says how many hours machine $i$ ran above its usual time (below it when negative). The extra bill of that day is

$$f(x) = \sum_{i}\sum_{j} A_{ij}\, x_i\, x_j + \sum_i b_i\, x_i$$

Here $A_{ij}$ is the price of the effect that machine $i$ has on machine $j$. The effect of the pump on the lift need not be the effect of the lift on the pump, so $A_{ij}$ and $A_{ji}$ can differ. The number $b_i$ is the plain price of one hour of machine $i$.

**Write `bill_and_slope(X, A, b)`.** `X` is a float array of shape `(n, d)`, one day in each row; `A` has shape `(d, d)` and `b` has shape `(d,)`. Return two arrays:

- the bills, shape `(n,)`: the value $f(x)$ of each day;
- the slopes, shape `(n, d)`: in row $r$ and column $k$ the derivative $\partial f / \partial x_k$ at day $r$.

Do not change the inputs. There can be 20000 days, so an array of shape `(n, n)` does not fit in memory. The program around your function reads the cases and prints the results.
