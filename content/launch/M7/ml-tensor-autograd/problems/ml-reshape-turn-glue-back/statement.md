Three operations of our engine change no number at all, they only move cells:

- `reshape(x, shape)`: the same cells, read row by row, in a new shape.
- `turn(x, axes)`: the axes in a new order. Axis number `q` of the result is axis `axes[q]` of `x`. A negative axis counts from the end, so `-1` is the last one.
- `glue(sheets, axis)`: two or more sheets joined along one axis (it may be negative too). Along that axis they may have different sizes. The same sheet may appear more than once.

Each makes a new `Sheet` with a `value`, a `slope` of the same shape, its `parents` and a `push`. A `push` has to **add** the slope of every cell of the result to the cell it came from: with $h(c)$ for the home of cell $c$,

$$\text{slope}_{p} = \sum_{c:\ h(c) = p} \text{slope}_c$$

The program in the starter does all this, and it is **broken**. What people saw: every result has the right values. The old tests, with pages of two axes and sheets of one size, all gave the right slopes. Since pages with three axes and sheets of unequal size came in, some slopes sit in the wrong cells, and some runs stop with an error about shapes.

**Find what is wrong and repair the program**, so that every leaf gets the right slope. Keep the names and the arguments of the functions. The program around them replays a **tape** (one sheet a line) and settles from the last sheet.
