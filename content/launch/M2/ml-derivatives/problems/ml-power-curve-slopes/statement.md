A curve is written as a sum of powers of $x$, each with a number in front:

$$f(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_K x^K$$

The exact slope of a curve at a point is called its **derivative**. For one power it follows a short rule: the power comes down in front as a multiplier, and the new power is one less.

$$\text{slope of } x^k = k \cdot x^{k-1}$$

So the slope of $x^3$ at $x = 2$ is $3 \cdot 2^2 = 12$. Three more facts are enough:

- The number in front stays: the slope of $5x^3$ is 5 times the slope of $x^3$.
- The slope of a sum is the sum of the slopes.
- A number alone, like $c_0$, never changes, so its slope is 0.

**Write `power_slopes(coef, xs)`.** `coef` is a 1-D float array where `coef[k]` is the number in front of $x^k$, so `coef[0]` is the number alone. `xs` is a 1-D float array of `m` points. Return the `m` slopes of $f$, one for each point, in the same order. A list or an array is fine. Do not change the inputs.

If `coef` has only one number, the curve is flat and every slope is 0. Here $x^0$ is 1 for every $x$, also for $x = 0$.
