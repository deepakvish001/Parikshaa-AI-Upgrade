Write a factory that gives each water tank three controls, so that **nobody outside can reach its water level** except through them.

**Write `make_tank(capacity, level)`.** It returns a tuple of three functions `(pour, draw, read)` for one new tank that holds `level` litres now and at most `capacity`.

- `pour(x)` adds `x` litres. What does not fit is spilled. It returns the litres spilled.
- `draw(x)` takes out `x` litres, or all the water if there is less. It returns the litres taken.
- `read()` returns the litres in the tank now.

The three functions of one tank share one level. Different tanks never affect each other, even with equal capacities. To copy a tank the program calls `make_tank` with that tank's capacity and `read()`.
