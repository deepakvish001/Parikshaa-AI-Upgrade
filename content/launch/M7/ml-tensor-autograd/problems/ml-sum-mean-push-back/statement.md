Write sum and mean over chosen axes for a small autograd engine, with their backward pass.

The engine parts used here:

- `Sheet(value, parents, push)` keeps an array `value` and an array `slope` of the same shape. `parents` are the sheets it was made from.
- `push` takes no arguments. When it is called, the new sheet's slope is final, and it **adds** each parent's share into that parent's `slope`.
- `settle(seed)` puts `seed` as the slope of the end sheet and calls every `push`, last sheet first.

**Write `squeeze(x, how, axis, keepdims)`.** `how` is `"sum"` or `"mean"`. `axis` is `None` (all axes) or a tuple of one or more different axes; a negative axis counts from the end, so `-1` is the last one. With `keepdims` true the reduced axes stay in the result with size 1, with `keepdims` false they disappear. Return a new `Sheet` with the value, the parents `(x,)` and the right `push`.

A mean divides by the number of cells that went into **one** result:

$$\text{mean}_g = \frac{1}{n_g} \sum_{c \in g} x_c$$

where $g$ is the group of cells behind one result and $n_g$ its size. Several sums and means are made from the **same** sheet, one after the other, and all their shares collect in `x.slope`.
