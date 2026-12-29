Questions come in slices (kinds), numbered from 0. A cheap small model answers first and a costly big model is asked only when needed. Choose each slice's confidence line so the total cost is smallest and accuracy stays at the target.

**Write `cheapest_cascade(small, big, slice_of, conf, small_ok, big_ok, target)`.** For every question you know its slice `slice_of`, the small model's confidence `conf` (0 to 1), and whether each model was right (`small_ok`, `big_ok`, 1 or 0).

For slice $g$ with its line:

- The small model answers, costing `small[g]`.
- If `conf` is **at least** the line, use that answer. Else also ask the big model, for `big[g]` more, and use its answer.

A line is one of the `conf` values of the slice's own questions, or `2.0`. With `2.0` the small model is **skipped**: each question goes straight to the big model and costs only `big[g]`. A slice without questions has line `2.0` and costs nothing.

At least `target` percent of **all questions together** must be right: right $\cdot\, 100 \ge$ `target` $\cdot\, n$. One slice may be weak if others make up for it.

**Return `(cost, right, lines)`** for the cheapest choice that does this, or `None` if none does. Equal cost: take the **most right answers**; if still tied, compare the line lists from slice 0 and take the smaller line at the first difference.
