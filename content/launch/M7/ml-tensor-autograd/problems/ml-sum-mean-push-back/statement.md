A relay team writes its lap times on a page: one row a runner, one column a lap. From this page the coach makes totals and averages: for each runner, for each lap, or for the whole page. Each of them must send its slope back to the lap times.

The parts of the engine used here:

- `Sheet(value, parents, push)` keeps an array `value` and an array `slope` of the same shape. `parents` are the sheets it was made from.
- `push` is a function with no arguments. When it is called, the slope of the new sheet is final, and it **adds** each parent's share into that parent's `slope`.
- `settle(seed)` puts `seed` at the end sheet as its slope and calls every `push`, last sheet first.

**Write `squeeze(x, how, axis, keepdims)`.** `how` is `"sum"` or `"mean"`. `axis` is `None` (all axes) or a tuple of one or more different axes; a negative axis counts from the end, so `-1` is the last one. With `keepdims` true the squeezed axes stay in the result with size 1, with `keepdims` false they disappear. Return a new `Sheet` with the value, the parents `(x,)` and the right `push`.

A mean divides by the number of cells that went into **one** result:

$$\text{mean}_g = \frac{1}{n_g} \sum_{c \in g} x_c$$

where $g$ is the group of cells behind one result and $n_g$ is its size. Several totals and averages are made from the **same** page, one after the other, and all their shares collect in `x.slope`.
