In a relay race only the fastest runner of a team decides the team's best time. A maximum works the same way on the way back: **only the numbers that won get a slope**. When several numbers win together, they share it equally.

Our small engine keeps every array in a `Sheet`:

- `value` is the array, `slope` has the same shape and starts at zero: it collects how much the result changes with each number.
- `parents` are the sheets it was made from. `push` is a function with no arguments that **adds** this sheet's slope, times the local derivative, into the slopes of its parents.
- `settle(seed)` puts `seed` on the slope of the last sheet and runs all the pushes.

For one group of numbers with the maximum $m$, reached $k$ times, and the slope $g$ on that maximum:

$$\text{slope}(x_i) \mathrel{+}= \frac{g}{k} \text{ if } x_i = m, \text{ else } 0$$

**Write the method `Sheet.max(axis, keepdims)`.** `axis` is `None` (the whole sheet is one group), one whole number, or a tuple of different axes. An axis may be negative: `-1` is the last one. With `keepdims` true every reduced axis stays with length 1, otherwise it goes away. Return a new `Sheet` with the maxima as its `value`, this sheet as its parent and a correct `push`.

The program asks several maxima of the **same** sheet, then settles each of them with its own seed, so the slopes add up. Do not change `value`.
