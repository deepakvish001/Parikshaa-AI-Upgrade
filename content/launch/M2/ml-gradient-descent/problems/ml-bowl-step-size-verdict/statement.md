The loss of a model with one weight $x$ is a bowl:

$$f(x) = a \, (x - c)^2$$

Its bottom is at $c$, and $a > 0$ says how steep it is. We start at `start` and take steps against the slope $f'(x)$, each with the same `rate`:

$$x_{\text{new}} = x - \text{rate} \cdot f'(x)$$

Before the training we want to know what each of several rates will do. Look at the **distance** from $x$ to the bottom and at the **side** of the bottom we are on. For a start that is not at the bottom, every step does the same thing, and it has a name:

- `crawls`: same side, and the distance shrinks by less than a tenth of itself.
- `glides`: same side, and the distance shrinks by a tenth of itself or more.
- `lands`: one step reaches the bottom exactly.
- `bounces`: the side changes and the distance shrinks.
- `swings`: the side changes and the distance stays the same.
- `escapes`: the side changes and the distance grows.

The name depends on `a` and the rate only, so give it also when `start` is the bottom itself. Two numbers closer than `0.000000001` count as equal here.

**Write `try_rates(a, c, start, rates, k)`.** `rates` is a 1-D float array and `k` a whole number, which may be large. Return two things of the same length as `rates`: a list of the names, and a float array of the places $x$ after exactly `k` steps. When that place is more than `1000000` away from `c`, put `np.inf` there instead. A start at the bottom stays at the bottom for every rate.

The program around your function reads the cases and prints the results.
