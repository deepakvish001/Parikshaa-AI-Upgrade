**Write the classes `Cart`, `Frog` and `Board`** of a small game in which every piece knows its own moves.

The interface `Piece` is given. `side()` returns the piece's side, `red` or `blue`. `moves(board, row, col)` returns the cells it can go to when it stands on that cell, in any order. A cell is a pair of row and column: a tuple in Python, `int[]{row, col}` in Java, a `pair` in C++, `[row, col]` in JavaScript.

`Board(rows, cols)` is empty at first. Rows and columns count from `1`.

- `put(piece, row, col)`: `true` when the piece now stands there; `false` when the cell is outside or taken.
- `at(row, col)`: the piece there, or null (`None` in Python) when the cell is empty or outside.
- `canLand(side, row, col)`: `true` when the cell is inside and holds no piece of this side.
- `moves(row, col)`: the cells the piece there can go to, **sorted by row, then column**. An empty list when no piece is there.
- `move(row, col, toRow, toCol)`: when `moves(row, col)` holds the target, the piece goes there, a piece of the other side on it leaves the board, and the answer is `true`. Otherwise nothing changes and it is `false`.

The pieces:

- `Cart(side, reach)`: goes straight up, down, left or right, `1` to `reach` cells. It may land on a piece of the other side but not pass over any piece.
- `Frog(side)`: jumps exactly `2` cells up, down, left or right. What is in between does not matter.

Both can only go where `canLand` says yes. There are no turns.

The program has a piece of its own, `Sparrow`, which uses `canLand`. So `Board` must not ask which class a piece is.

In Python the method is `can_land`.
