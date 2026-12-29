Implement every op of a small tensor autograd engine, so that each leaf gets its slope after a recorded program (a **tape**) is run.

Every array is a `Sheet` with a `value`, a `slope` of the same shape starting at zero, its `parents`, and a `push`: a function with no arguments that **adds** this sheet's slope, times the local derivative, into its parents' slopes. Ready: `ledger_order(root)`, `settle()`, and `shrink(slope, shape)`, which sums a slope over the axes broadcasting stretched.

**Write `do_step(name, sheets, extra)`.** It makes one new `Sheet` from the list `sheets` with the right `parents` and `push`.

| name | sheets | extra | value |
|---|---|---|---|
| `add`, `mul` | 2 | `None` | number by number, with broadcasting |
| `matmul` | 2 | `None` | `a @ b`, at least 2 axes each, the axes before the last two broadcast |
| `tanh`, `exp` | 1 | `None` | number by number |
| `sum`, `max` | 1 | `(axis, keep)` | over one axis, or all if `axis` is `None`; `keep` is `keepdims` |
| `reshape` | 1 | new shape | the same numbers in the same order |
| `turn` | 1 | axes | axis `i` of the result is axis `axes[i]` of the sheet |
| `pick` | 1 | array of rows | `value[rows]` on the first axis |
| `glue` | 1 or more | axis | the sheets joined along one existing axis |

For a batched product of $A$ and $B$ with slope $G$ on the result, before shrinking:

$$\text{slope}_A \mathrel{+}= G B^\top, \quad \text{slope}_B \mathrel{+}= A^\top G$$

where $\top$ swaps only the last two axes. Equal winners of a `max` share the slope equally. Rows in `pick` may repeat, the same sheet may stand twice in one step, and an axis or a row may be negative.

The program settles the last sheet with slope 1 on each number. A leaf the result does not use keeps slope 0.
