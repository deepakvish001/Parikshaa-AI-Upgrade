A board game has a map with a wavy river bank. Its height above the bottom edge at place $x$ is $f(x)$. We want the area between the bank and the bottom edge from $x = a$ to $x = b$, but we can only ask for the height at a few random places.

Here is the plan. Each random number $u_i$ from 0 to 1 becomes a place spread evenly over the map, and we read the height there:

$$x_i = a + (b - a) \cdot u_i, \qquad y_i = f(x_i)$$

The average height times the width is our guess of the area:

$$\text{area} = (b - a) \cdot \bar{y}, \qquad \bar{y} = \frac{1}{n} \sum_{i=1}^{n} y_i$$

Other random numbers would give another guess. The **standard error** says how far a guess like this is usually from the true area:

$$\text{error} = (b - a) \cdot \frac{s}{\sqrt{n}}, \qquad s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (y_i - \bar{y})^2}$$

Here $n$ is how many random numbers there are, and $s$ is the spread of the heights. Note the $n - 1$ in it.

**Write `guess_area(f, a, b, u)`.** `f` is a function: give it a 1-D array of places and it returns the array of heights. `u` is a 1-D float array. Return the area and its standard error, in this order. Where the bank is below the bottom edge, $f(x)$ is negative and that part counts as negative area. Do not change `u`.

The program around your function reads the cases, makes `f` and prints the results.
