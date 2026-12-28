A clinic's thermometer shows a reading $X$ that follows a bell curve. The curve is highest at `mean`, and `sd` (the standard deviation, above 0) says how wide it is. Its height at $x$, called the **density**, is

$$f(x) = \frac{1}{\text{sd} \cdot \sqrt{2\pi}} \cdot \exp\left(-\frac{z^2}{2}\right), \quad z = \frac{x - \text{mean}}{\text{sd}}$$

The chance that a reading falls between two marks is the area under the curve between them.

**Write `between_marks(mean, sd, first, second)`.** `first` and `second` are 1-D float arrays of the same length. Return two arrays of that length:

1. the density at every `first[i]`;
2. the chance that a reading falls between `first[i]` and `second[i]`.

Either of the two marks may be the larger one; the chance is never negative. If the marks are equal, it is 0. Do not change the inputs.

Some marks lie far from the mean, where chances like `1e-150` are normal. **The first six digits** of such an answer must be right too: `0` is not accepted for it.

You may use `math.erf` and `math.erfc`, which take one number at a time. For a bell with mean 0 and sd 1, the chance of a value from $-a$ to $a$ is `math.erf(a / math.sqrt(2))` for $a \ge 0$, and `math.erfc(y)` is $1 - $ `math.erf(y)`, worked out without rounding to 0.
