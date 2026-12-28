An engine that knows plus, times and `exp` can build almost anything, but some things come out broken. For those we give it **one own op with its own push**. Here are two.

Our small engine keeps every array in a `Sheet` with a `value`, a `slope` of the same shape, its `parents`, and a `push` that adds slopes into the parents. A ready method helps you: `sheet.own(result, back)` returns a new `Sheet` with the value `result`; in the push it calls `back(slope)` with the slope of the new sheet and adds what comes back, an array of the shape of `sheet`, into `sheet.slope`.

All sheets here have two axes. **Write two functions, each returning a new `Sheet`.**

1. `soft_top(sheet)`, a smooth maximum of every row $x$:

$$\text{out} = \log \sum_j \exp(x_j)$$

The log is the natural one, and the result keeps one column. Its true derivative is what the push must use, but for values such as `1000` or `-1000` a step by step `exp` and `log` gives infinity or minus infinity. Yours must be right there too.

2. `snap(sheet, step, lo, hi)` puts every number on a coarse grid, as small devices store them:

$$\text{out} = \min(hi, \max(lo, step \cdot \lfloor x / step + 0.5 \rfloor))$$

Its true slope is 0 almost everywhere, so nothing before it would ever learn. The push must **pretend** instead: where `lo ≤ x ≤ hi`, with `x` the number before snapping, the slope passes unchanged; elsewhere it is 0.

The program builds a graph with these two and the ready ops, puts the slope 1 on every number of the last sheet and prints the slopes of the leaves. Do not change `value`.
