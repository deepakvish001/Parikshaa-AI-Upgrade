**Write two shapes, `Box` and `Stairs`, and two painters, `TextPainter` and `CodePainter`**, so that every shape works with every painter, also with those you have never seen.

The interface `Painter` is given. Its method `row(gap, length)` returns one row as text: `gap` empty cells, then `length` filled cells.

- `TextPainter(mark)`: a dot for each empty cell, then `mark` for each filled cell, like `..xxx`.
- `CodePainter()`: the two numbers, like `2.3x`. When `gap` is `0` it returns only `3x`.

The interface `Shape` is given too. A shape is built with the painter it uses:

- `Box(painter, width, height)`: `height` rows, each with gap `0` and `width` filled cells.
- `Stairs(painter, steps)`: `steps` rows from top to bottom. Row `i` (from 1) has `i` filled cells at the right end of a row of `steps` cells.

Every shape has three methods:

- `draw()` returns the list of rows, from top to bottom. It asks the painter **once for each row**, anew at every call.
- `grow(factor)` multiplies every side by `factor` and returns true. If a side would pass `20`, nothing changes and it returns false.
- `cells()` returns the number of filled cells. It does not use the painter.

Many shapes may share one painter. The program has a painter of its own that numbers its rows, and a shape of its own, `Comb`.
