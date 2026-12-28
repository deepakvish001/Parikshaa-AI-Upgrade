Time to put the whole engine together. A recorded program, a **tape**, makes one array after the other; some are used many times, some are stretched by broadcasting. At the end every leaf must know how the result changes with each of its numbers.

Every array is a `Sheet` with a `value`, a `slope` of the same shape that starts at zero, its `parents`, and a `push`: a function with no arguments that **adds** this sheet's slope, times the local derivative, into the slopes of its parents. These parts are ready: `ledger_order(root)`, `settle()`, and `shrink(slope, shape)`, which sums a slope over the axes that broadcasting stretched, so that it has the given shape again.

**Write `do_step(name, sheets, extra)`.** It makes one new `Sheet` from the list `sheets` and gives it the right `parents` and `push`.

| name | sheets | extra | value |
|---|---|---|---|
| `add`, `mul` | 2 | `None` | number by number, with broadcasting |
| `matmul` | 2 | `None` | `a @ b`, at least 2 axes each, the axes before the last two broadcast |
| `tanh`, `exp` | 1 | `None` | number by number |
| `sum`, `max` | 1 | `(axis, keep)` | over one axis, or over all if `axis` is `None`; `keep` is `keepdims` |
| `reshape` | 1 | new shape | the same numbers in the same order |
| `turn` | 1 | axes | axis `i` of the result is axis `axes[i]` of the sheet |
| `pick` | 1 | array of rows | `value[rows]` on the first axis |
| `glue` | 1 or more | axis | the sheets joined along one existing axis |

For a batched product of $A$ and $B$ with the slope $G$ on the result, before shrinking:

$$\text{slope}_A \mathrel{+}= G B^\top, \quad \text{slope}_B \mathrel{+}= A^\top G$$

where $\top$ swaps only the last two axes. Equal winners of a `max` share the slope equally. Rows in `pick` may repeat, the same sheet may stand twice in one step, and an axis or a row may be negative.

The program settles the last sheet with slope 1 on each of its numbers. A leaf that the result does not use keeps the slope 0.
