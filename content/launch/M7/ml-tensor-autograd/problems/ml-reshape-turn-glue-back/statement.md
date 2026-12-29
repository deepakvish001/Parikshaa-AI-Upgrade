**Find the bug** and repair a small autograd engine whose slopes land in the wrong cells. Three of its ops only move cells:

- `reshape(x, shape)`: the same cells, read row by row, in a new shape.
- `turn(x, axes)`: the axes in a new order. Axis number `q` of the result is axis `axes[q]` of `x`. A negative axis counts from the end, so `-1` is the last one.
- `glue(sheets, axis)`: two or more sheets joined along one axis (it may be negative too). Along that axis their sizes may differ. The same sheet may appear more than once.

Each makes a new `Sheet` with a `value`, a `slope` of the same shape, its `parents` and a `push`. A `push` must **add** the slope of every cell of the result to the cell it came from: with $h(c)$ the home of cell $c$,

$$\text{slope}_{p} = \sum_{c:\ h(c) = p} \text{slope}_c$$

The program in the starter is **broken**. Every result has the right values. Tests with two axes and sheets of one size gave right slopes. With three axes and sheets of unequal size, some slopes sit in the wrong cells, and some runs stop with a shape error.

**Repair the program** so that every leaf gets the right slope. Keep the names and arguments of the functions. The program around them replays a **tape** (one sheet a line) and settles from the last sheet.
