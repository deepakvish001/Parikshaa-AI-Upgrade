A language model keeps one row of numbers for every word of its list. A sentence picks the rows of its words, and a common word is picked again and again. On the way back **every copy brings a slope, and all of them must be added to the one row they came from**.

Our small engine keeps every array in a `Sheet`: `value` is the array, `slope` has the same shape and starts at zero, `parents` are the sheets it was made from, and `push` is a function with no arguments that **adds** this sheet's slope into the slopes of its parents. `settle(seed)` puts `seed` on a sheet's slope and runs the pushes.

**Write two methods of `Sheet`.** Each returns a new `Sheet` with a correct `push`.

1. `pick(rows, blank)`: `rows` is an array of whole numbers with 1 or 2 axes. The result holds `value[rows]`, so its shape is the shape of `rows`, then the other axes of the sheet. `blank` is `None` or the number of a filler row, counted from 0: that row is picked like the others, but **this pick gives it no slope**. Slopes from other picks stay on it.
2. `pick_along(index, axis)`: `index` has as many axes as the sheet, and the same lengths except along `axis`. For `axis = 1` of a sheet with 2 axes:

$$\text{out}[i, j] = \text{value}[i, \text{index}[i, j]]$$

and in the same way for every other axis.

Numbers in `rows` and `index` may be negative and may repeat: `-1` means the last place. `axis` may be negative too. The program makes all picks from one sheet first, then settles each with its own seed.
