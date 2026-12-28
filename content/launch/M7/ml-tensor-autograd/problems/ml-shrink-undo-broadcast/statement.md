From here on our engine works with whole pages of numbers. A `Sheet` keeps a `value` (an array) and a `slope` of the **same shape**: how much the final result moves when each cell of `value` moves by a little.

In a pottery class 4 glaze prices are added to a table of 3 batches by 4 pots. NumPy stretches the small array over the big one: it writes missing axes **on the left**, and repeats every axis of size 1. So one price is used in 3 cells, and it is answerable for all 3. The slope that comes back has the big shape `(3, 4)`, but the prices need a slope of shape `(4,)`.

If the small cell $p$ was copied into the big cells $C(p)$, then

$$\text{small}_p = \sum_{c \in C(p)} \text{slope}_c$$

**Write `shrink(slope, shape)`.** `slope` is a float array of the big shape. `shape` is a tuple, the shape of the small array before it was stretched; it may be `()`, a single number with no axes. Return an array of exactly that `shape`, where every cell holds the sum of all the slopes of its copies. If nothing was stretched, the numbers stay as they are. Do not change `slope`.

The program around your function reads the cases and prints the shape and the numbers of what you return.
