The school office keeps fee totals in a small sheet of its own. It has columns `A` to `Z` and rows `1` to `26`, so a cell name looks like `C7`. At the start every cell holds `0`. There are three commands:

- `set X v`: cell `X` now holds the number `v`. Any formula it had is gone.
- `sum X k r1 ... rk`: cell `X` now holds a **formula**: the sum of the `k` references. A reference is one cell such as `B2`, or a rectangle such as `A1:C3` (top-left corner, then bottom-right corner). A cell that is covered twice is added twice. This also replaces what `X` held before.
- `get X`: report the value of `X`.

A formula stays alive: when a cell it uses changes, directly or through other formulas, its value changes too. No formula ever depends on itself.

**Answer every `get` command.**

Write a class `Sheet` with `set_value(cell, v)`, `set_sum(cell, refs)` and `get(cell)` (in C++, Java and JavaScript: `setValue`, `setSum`, `get`; in C: the functions `set_value`, `set_sum`, `get`).
