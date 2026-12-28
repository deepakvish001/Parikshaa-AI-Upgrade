Meena runs a kirana shop in Indore. She wants to compare the prices on a shelf with other things that are not in rupees, so every price must become a number **from 0 to 1**. The cheapest item gets 0, the dearest gets 1, and the rest keep their place in between:

$$v_i = \frac{x_i - x_{\text{min}}}{x_{\text{max}} - x_{\text{min}}}$$

Here $x_i$ is the price of item $i$, $x_{\text{min}}$ is the smallest price on the shelf, $x_{\text{max}}$ is the largest, and $v_i$ is the new number.

**Write `zero_to_one(prices)`.** `prices` is a 1-D float array. Return a new float array of the same length, in the same order. If all prices are equal, every new number is `0`. Do not change `prices`.

One new thing: a NumPy array works on all its values at once. If `a` is an array, `a - 3` takes 3 from each value and `a / 2` halves each value, with no loop. `a.min()` is its smallest value and `a.max()` its largest.

The program around your function reads the cases and prints the results.
