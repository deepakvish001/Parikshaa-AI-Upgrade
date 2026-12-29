Estimate the area under `f` from `a` to `b` with random points, and give its standard error.

Each uniform $u_i$ (0 to 1) becomes a place, and we read the height:

$$x_i = a + (b - a) \cdot u_i, \qquad y_i = f(x_i)$$

$$\text{area} = (b - a) \cdot \bar{y}, \qquad \bar{y} = \frac{1}{n} \sum_{i=1}^{n} y_i$$

$$\text{error} = (b - a) \cdot \frac{s}{\sqrt{n}}, \qquad s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (y_i - \bar{y})^2}$$

$n$ is the count of random numbers.

**Write `guess_area(f, a, b, u)`.** `f` takes a 1-D array of places and returns their heights. `u` is a 1-D float array.

**Return the area and its standard error, in this order.** Where $f(x)$ is negative that part counts as negative area. Do not change `u`.

The surrounding program reads the cases, makes `f` and prints the results.
