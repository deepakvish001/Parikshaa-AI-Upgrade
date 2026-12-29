**Run the program and return the smallest rectangle with sides along the axes that contains every cell the crane stands on (the start too). Then, for each of `q` numbers `t`, give the cell where the crane stands after exactly `t` drives** (`t = 0` is the start).

The crane starts at cell `(0, 0)` of a square grid, facing north (positive y). The program is read from left to right:

- `F` drives one cell forward.
- `R` turns 90 degrees to the right (north becomes east), `L` 90 degrees to the left. A turn does not change the cell.
- `k(body)` runs `body` exactly `k` times in a row. `k` is a whole number, and `body` is again a program. Repeats may be nested.

Write the function `craneProgram(program, times)` (in Python and C: `crane_program`). It returns the rectangle as `minX, maxX, minY, maxY`, followed by `x, y` for each `t` in the given order.
