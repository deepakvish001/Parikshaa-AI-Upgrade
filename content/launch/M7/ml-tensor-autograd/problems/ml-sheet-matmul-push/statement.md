Write the matrix product of a small autograd engine, with its backward pass, including the 1-D cases. The engine's `+` is ready.

The engine parts used here:

- `Sheet(value, parents, push)` keeps an array `value` and an array `slope` of the same shape. `parents` are the sheets it was made from.
- `push` takes no arguments. When it is called, the new sheet's slope is final, and it **adds** each parent's share into that parent's `slope`.
- `settle(seed)` puts `seed` as the slope of the end sheet and calls every `push`, last sheet first.

With $S$ the slope of the product $P = AB$, and $r$ the final result:

$$\frac{\partial r}{\partial A_{ij}} = \sum_{q} S_{iq} B_{jq} \qquad \frac{\partial r}{\partial B_{jq}} = \sum_{i} A_{ij} S_{iq}$$

**Write `matmul(a, b)`** for two sheets. Return a new `Sheet` with value `a.value @ b.value`, parents `(a, b)` and the right `push`. Either sheet may have **one axis**, as in NumPy: a 1-D `a` of `k` numbers acts as one row, a 1-D `b` as one column, and that axis is missing from the result (two 1-D sheets give one number, shape `()`). A slope always has the shape of its value. The slopes of `a` and `b` may already hold numbers: add to them. `a` and `b` may be the **same** sheet.
