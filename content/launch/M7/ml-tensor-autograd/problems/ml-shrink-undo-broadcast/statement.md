Sum a slope back to the shape an array had before NumPy broadcasting stretched it.

A `Sheet` keeps a `value` (an array) and a `slope` of the **same shape**: how much the final result moves when each cell of `value` moves a little.

Broadcasting writes missing axes **on the left** and repeats every axis of size 1. For example, 4 prices added to a table of 3 by 4 are each used in 3 cells. The slope that comes back has the big shape `(3, 4)`, but the prices need a slope of shape `(4,)`.

If the small cell $p$ was copied into the big cells $C(p)$, then

$$\text{small}_p = \sum_{c \in C(p)} \text{slope}_c$$

**Write `shrink(slope, shape)`.** `slope` is a float array of the big shape. `shape` is a tuple, the shape before stretching; it may be `()`, a single number with no axes.

Return an array of exactly that `shape`, where every cell holds the sum of the slopes of all its copies. If nothing was stretched, the numbers stay as they are. Do not change `slope`.
