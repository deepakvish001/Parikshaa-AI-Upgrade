For each learning rate, name how gradient descent behaves and give the position after `k` steps.

The loss is

$$f(x) = a (x - c)^2$$

with bottom at $c$ and $a > 0$. From `start`, every step is

$$x_{\text{new}} = x - \text{rate} \cdot f'(x)$$

From a start away from the bottom, every step does the same thing:

- `crawls`: same side, distance to the bottom shrinks by less than a tenth of itself.
- `glides`: same side, distance shrinks by a tenth or more.
- `lands`: one step reaches the bottom exactly.
- `bounces`: the side changes and the distance shrinks.
- `swings`: the side changes and the distance stays the same.
- `escapes`: the side changes and the distance grows.

The name depends only on `a` and the rate, so give it even when `start` is the bottom. Numbers closer than `0.000000001` count as equal.

**Write `try_rates(a, c, start, rates, k)`.** `rates` is a 1-D float array, `k` a whole number that may be large.

**Return two things as long as `rates`:** a list of names, and a float array of the positions $x$ after exactly `k` steps. Put `np.inf` for a position more than `1000000` from `c`. A start at the bottom stays there for every rate. The surrounding program reads the cases and prints the results.
