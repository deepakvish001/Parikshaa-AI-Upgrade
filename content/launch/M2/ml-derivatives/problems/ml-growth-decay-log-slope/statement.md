Return the slope, at `x`, of a sum of `n` exponential, logarithm and power terms.

$e \approx 2.71828$, and $\ln$ is the **natural log** (`np.log` or `math.log`). The slopes (**derivatives**) at $x > 0$ are:

- slope of $e^{bx}$ is $b \cdot e^{bx}$;
- slope of $\ln x$ is $1 / x$;
- slope of $x^b$ is $b \cdot x^{b-1}$, also when $b$ is a fraction or below 0.

A number in front stays in front, a number alone has slope 0, and the slope of a sum is the sum of the slopes.

Term `i` has a kind and numbers `a[i]`, `b[i]`:

- `exp` is $a \cdot e^{bx}$;
- `log` is $a \cdot \ln(b x)$, with $b$ always above 0;
- `pow` is $a \cdot x^b$.

**Write `slope_of_sum(kinds, a, b, x)`.** `kinds` is a 1-D NumPy array of the words `"exp"`, `"log"`, `"pow"`; `a` and `b` are 1-D float arrays of the same length; `x` is a float above 0.

**Return one number: the slope of the whole sum at `x`.** Do not change the inputs.
