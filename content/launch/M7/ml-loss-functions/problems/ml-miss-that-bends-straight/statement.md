A coach guesses the finish time of each relay team. A squared miss is smooth near zero, but one strange race makes it huge. A plain miss stays calm, but has a sharp corner at zero. This loss uses the square for small misses and a straight line for large ones.

The miss is $e_i = \text{guess}_i - \text{target}_i$. Every item has its own **limit** $d_i$, where the curve turns into a line.

If $|e_i| \le d_i$ the cost is

$$\frac{e_i^2}{2}$$

and if $|e_i| > d_i$ it is

$$d_i \cdot \left(|e_i| - \frac{d_i}{2}\right)$$

The loss of the batch is the plain mean of the `n` costs.

**Write `bending_bill(guess, target, limit)`.** All three are float arrays of shape `(n,)`. Return two things: the mean loss, and an array of shape `(n,)` with the **slope** of that mean for every guess. The slope says how fast the mean loss grows when this one guess grows a little:

$$\text{slope}_i = \frac{\partial\,\text{mean}}{\partial\,\text{guess}_i}$$

Do not change the inputs. The program around your function reads the cases and prints the results.
