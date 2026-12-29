**Write the class `Sheet`**, in which a cell with a formula follows the cells it is made of.

Two interfaces are given. `Formula` has `inputs()`, the names of its cells (all different), and `compute(values)`, which gets the values of these cells in the same order and returns a number. `CellWatcher` has `changed(cell, value)`.

- `Sheet()`: every cell is the plain number `0` until something else is said.
- `value(cell)` returns the present value and never computes anything.
- `setNumber(cell, number)` makes the cell a plain number. A formula it had is gone.
- `setFormula(cell, formula)` gives the cell a formula instead of what it had, and returns `true`. If the cell would then depend on itself, directly or through other cells, it returns `false`: nothing changes and nothing is computed.
- `watch(cell, watcher)` adds a watcher from outside. The same one may be added twice, and is then told twice.

What happens in one `setNumber` or `setFormula`:

1. A new formula is computed once, with the present values.
2. Any other cell is computed only if **the value of at least one of its inputs has changed** in this call. It is computed **once**, after all its inputs have their final values.
3. When all cells are settled, the watchers are told: for every cell whose value differs from before the call, one `changed` for each of its watchers. The cells go in alphabetical order, the watchers of a cell in the order they were added. A watcher may ask the sheet for any value; it changes nothing.

The program's formulas write down every `compute`, and its watchers read a second cell. In Python the methods are `set_number` and `set_formula`.
