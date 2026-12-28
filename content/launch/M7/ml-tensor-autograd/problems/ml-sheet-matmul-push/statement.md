A layer multiplies a page of rows by a page of weights and adds a row of biases: $Y = AB + c$. The `+` of our engine is ready. The product is yours.

The parts of the engine used here:

- `Sheet(value, parents, push)` keeps an array `value` and an array `slope` of the same shape. `parents` are the sheets it was made from.
- `push` is a function with no arguments. When it is called, the slope of the new sheet is final, and it **adds** each parent's share into that parent's `slope`.
- `settle(seed)` puts `seed` at the end sheet as its slope and calls every `push`, last sheet first.

With $S$ for the slope of the product $P = AB$, a cell of $A$ and a cell of $B$ get

$$\frac{\partial r}{\partial A_{ij}} = \sum_{q} S_{iq} B_{jq} \qquad \frac{\partial r}{\partial B_{jq}} = \sum_{i} A_{ij} S_{iq}$$

where $r$ is the final result.

**Write `matmul(a, b)`** for two sheets. Return a new `Sheet` with the value `a.value @ b.value`, the parents `(a, b)` and the right `push`. Either sheet may have **one axis**, as in NumPy: a 1-D `a` of `k` numbers acts as one row, a 1-D `b` as one column, and that axis is missing from the result (two 1-D sheets give a single number, shape `()`). A slope always has the shape of its value. The slopes of `a` and `b` may already hold numbers from earlier work: add to them. `a` and `b` may be the **same** sheet.
