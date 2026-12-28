A straight line has one slope. A curve bends, so its slope is different at every point. A simple way to guess the slope of a curve $f$ at a point $x$: go a small step $h$ ahead, and take the slope of the straight line between the two points.

$$\text{guess} = \frac{f(x + h) - f(x)}{h}$$

Our curve is

$$f(x) = a x^3 + b x^2 + c x + d$$

For this curve the **exact** slope at $x$ is known. You may use it as given; a later problem shows where it comes from:

$$\text{exact} = 3 a x^2 + 2 b x + c$$

The **gap** is $\text{guess} - \text{exact}$. It is above 0 when the guess is too big and below 0 when the guess is too small.

**Write `step_slopes(a, b, c, d, x, steps)`.** The first five are floats and `steps` is a 1-D float array of `m` step sizes, all above 0. Return two rows (lists or arrays) of length `m`: the guesses and the gaps, one for each step size, in the order of `steps`. Do not change `steps`.

The program around your function reads the cases and prints the results.
