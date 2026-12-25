A crawler crane stands on a huge yard divided into square cells, at cell `(0, 0)`, facing north (the positive y direction). It runs a short program. The program is read from left to right:

- `F` drives one cell forward.
- `R` turns 90 degrees to the right (north becomes east), `L` turns 90 degrees to the left. A turn does not change the cell.
- `k(body)` runs `body` exactly `k` times in a row. `k` is a whole number, and `body` is again a program. Repeats may be nested.

The site engineer wants two things. First, **the smallest rectangle with sides along the axes that contains every cell the crane stands on**, including the start. Second, for each of `q` numbers `t`, **the cell where the crane stands after exactly `t` drives** (`t = 0` is the start).

Write the function `craneProgram(program, times)` (in Python and C: `crane_program`). It returns the rectangle as `minX, maxX, minY, maxY`, followed by `x, y` for each `t` in the given order.
