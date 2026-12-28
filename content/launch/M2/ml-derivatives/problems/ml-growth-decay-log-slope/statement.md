Almost every formula in machine learning is built from three kinds of pieces: growth or decay $e^{bx}$, the logarithm $\ln x$, and powers $x^b$. Here $e \approx 2.71828$, and $\ln$ is the **natural log**: $\ln x$ is the power that $e$ needs to become $x$. It is `np.log` or `math.log` in Python.

The exact slope (the **derivative**) of each piece at a point $x > 0$ is known:

- the slope of $e^{bx}$ is $b \cdot e^{bx}$;
- the slope of $\ln x$ is $1 / x$;
- the slope of $x^b$ is $b \cdot x^{b-1}$, also when $b$ is a fraction or below 0.

A number in front stays in front, a number alone has slope 0, and the slope of a sum is the sum of the slopes.

Now a formula is a sum of `n` terms. Term `i` has a kind and two numbers `a[i]` and `b[i]`:

- kind `exp` is $a \cdot e^{bx}$;
- kind `log` is $a \cdot \ln(b x)$, where $b$ is always above 0;
- kind `pow` is $a \cdot x^b$.

**Write `slope_of_sum(kinds, a, b, x)`.** `kinds` is a 1-D NumPy array of the words `"exp"`, `"log"` and `"pow"`, `a` and `b` are 1-D float arrays of the same length, and `x` is one float above 0. Return one number: the slope of the whole sum at `x`. Do not change the inputs.
