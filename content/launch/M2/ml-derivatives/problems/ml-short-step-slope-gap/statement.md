For each step size, return the forward-difference slope of a cubic and how far it misses the exact slope.

$$\text{guess} = \frac{f(x + h) - f(x)}{h}$$

$$f(x) = a x^3 + b x^2 + c x + d$$

The exact slope at $x$ is

$$\text{exact} = 3 a x^2 + 2 b x + c$$

The **gap** is $\text{guess} - \text{exact}$: above 0 when the guess is too big, below 0 when too small.

**Write `step_slopes(a, b, c, d, x, steps)`.** The first five are floats; `steps` is a 1-D float array of `m` step sizes, all above 0.

**Return two rows (lists or arrays) of length `m`:** the guesses and the gaps, in the order of `steps`. Do not change `steps`. The surrounding program reads the cases and prints the results.
