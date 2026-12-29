Add two custom ops, each with its own backward pass, to a small array autograd engine.

Every array is a `Sheet` with a `value`, a `slope` of the same shape, its `parents`, and a `push` that adds slopes into the parents. A helper is ready: `sheet.own(result, back)` returns a new `Sheet` with the value `result`; in the push it calls `back(slope)` with the new sheet's slope and adds what comes back (shaped like `sheet`) into `sheet.slope`.

All sheets here have two axes. **Write two functions, each returning a new `Sheet`.**

1. `soft_top(sheet)`, a smooth maximum of every row $x$ (natural log), keeping one column:

$$\text{out} = \log \sum_j \exp(x_j)$$

The push must use its true derivative. For values such as `1000` or `-1000` a step by step `exp` and `log` gives infinity; yours must be right there too.

2. `snap(sheet, step, lo, hi)` rounds every number to a coarse grid:

$$\text{out} = \min(hi, \max(lo, step \cdot \lfloor x / step + 0.5 \rfloor))$$

Its true slope is 0 almost everywhere, so the push must **pretend**: where `lo ≤ x ≤ hi`, with `x` the number before rounding, the slope passes unchanged; elsewhere it is 0.

The program builds a graph with these and the ready ops, puts slope 1 on every number of the last sheet and prints the slopes of the leaves. Do not change `value`.
