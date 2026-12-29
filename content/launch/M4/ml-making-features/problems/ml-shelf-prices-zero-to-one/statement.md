Scale every price on a shelf to a number **from 0 to 1**: the cheapest gets 0, the dearest gets 1, and the rest keep their place in between.

$$v_i = \frac{x_i - x_{\text{min}}}{x_{\text{max}} - x_{\text{min}}}$$

Here $x_i$ is the price of item $i$, $x_{\text{min}}$ the smallest price on the shelf, $x_{\text{max}}$ the largest, and $v_i$ the new number.

**Write `zero_to_one(prices)`.** `prices` is a 1-D float array. **Return a new float array** of the same length, in the same order. If all prices are equal, every new number is `0`. Do not change `prices`.

A NumPy array works on all its values at once. If `a` is an array, `a - 3` takes 3 from each value and `a / 2` halves each value, with no loop. `a.min()` is its smallest value and `a.max()` its largest.
