A list of numbers `x` is stored in `b` bits with marks that lie evenly around 0. We may choose a **cut line** `c`. The marks then run from `-c` to `c`, and a number outside is stored as the last mark on its side. With $\mathrm{top} = 2^{b-1} - 1$:

$$\mathrm{scale} = \frac{c}{\mathrm{top}}$$

$$\mathrm{code} = \text{round}(x / \mathrm{scale})$$

A code below `-top` becomes `-top`, a code above `top` becomes `top`, and the number read back is $\mathrm{back} = \mathrm{scale} \cdot \mathrm{code}$.

A line far out cuts nothing, but its marks lie far apart, so every number is rounded roughly. A line close to 0 rounds finely but cuts the large numbers. The error of a line is the mean of $(x - \mathrm{back})^2$ over all `n` numbers. It has two parts, and both are divided by the same `n`:

- **cut part**: only the numbers with $|x| > c$;
- **rounding part**: all the other numbers.

Let `peak` be the largest $|x|$. There are `K` lines to try: $c_j = \mathrm{peak} \cdot j / K$ for $j = 1, 2, \dots, K$.

**Write `best_line(x, b, K)`.** It returns `j`, the error of $c_j$, its cut part and its rounding part, for the line with the smallest error. Lines whose error is less than `0.000000001` above the smallest one count as equally good; among them take the **smallest** `j`. If every number is 0, return `1, 0, 0, 0`. Do not change `x`.
