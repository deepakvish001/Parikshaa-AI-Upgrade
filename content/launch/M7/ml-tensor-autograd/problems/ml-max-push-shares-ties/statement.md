Implement `max` with its backward pass in a small array autograd engine. Only the winning numbers get a slope, and tied winners share it equally.

Every array is a `Sheet`:

- `value` is the array; `slope` has the same shape, starts at zero and collects how much the result changes with each number.
- `parents` are the sheets it was made from. `push` takes no arguments and **adds** this sheet's slope, times the local derivative, into its parents' slopes.
- `settle(seed)` puts `seed` on the slope of the last sheet and runs all pushes.

For one group with maximum $m$, reached $k$ times, and slope $g$ on that maximum:

$$\text{slope}(x_i) \mathrel{+}= \frac{g}{k} \text{ if } x_i = m, \text{ else } 0$$

**Write the method `Sheet.max(axis, keepdims)`.** `axis` is `None` (the whole sheet is one group), one whole number, or a tuple of different axes. An axis may be negative: `-1` is the last one. With `keepdims` true every reduced axis stays with length 1, otherwise it goes away. Return a new `Sheet` with the maxima as `value`, this sheet as parent and a correct `push`.

The program asks several maxima of the **same** sheet, then settles each with its own seed, so the slopes add up. Do not change `value`.
