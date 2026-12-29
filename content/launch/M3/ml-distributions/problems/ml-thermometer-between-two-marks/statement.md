Return the normal density at `first` and the chance between `first` and `second`.

A reading $X$ is normal with `mean` and `sd` (above 0). Its **density** is

$$f(x) = \frac{1}{\text{sd} \cdot \sqrt{2\pi}} \cdot \exp\left(-\frac{z^2}{2}\right), \quad z = \frac{x - \text{mean}}{\text{sd}}$$

The chance between two marks is the area under the curve.

**Write `between_marks(mean, sd, first, second)`.** `first`, `second` are 1-D float arrays of equal length.

**Return two arrays:**

1. the density at every `first[i]`;
2. the chance of a reading between `first[i]` and `second[i]`.

Either mark may be larger; the chance is never negative, and 0 when they are equal. Do not change the inputs.

Far from the mean, chances like `1e-150` are normal; their **first six digits** must be right (`0` is not accepted).

You may use `math.erf` and `math.erfc` (one number at a time). For mean 0, sd 1, the chance from $-a$ to $a$ is `math.erf(a / math.sqrt(2))` for $a \ge 0$, and `math.erfc(y)` is $1 - \text{erf}(y)$ without rounding to 0.
