Return the slope of a polynomial at every point in `xs`.

$$f(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_K x^K$$

The exact slope is the **derivative**:

$$\text{slope of } x^k = k \cdot x^{k-1}$$

So the slope of $x^3$ at $x = 2$ is $3 \cdot 2^2 = 12$. Also:

- the number in front stays: the slope of $5x^3$ is 5 times that of $x^3$;
- the slope of a sum is the sum of the slopes;
- a number alone, like $c_0$, has slope 0.

**Write `power_slopes(coef, xs)`.** `coef` is a 1-D float array where `coef[k]` is the number in front of $x^k$, so `coef[0]` is the number alone. `xs` is a 1-D float array of `m` points.

**Return the `m` slopes of $f$, in order**, as a list or array. Do not change the inputs.

If `coef` has only one number, every slope is 0. Here $x^0$ is 1 for every $x$, also $x = 0$.
