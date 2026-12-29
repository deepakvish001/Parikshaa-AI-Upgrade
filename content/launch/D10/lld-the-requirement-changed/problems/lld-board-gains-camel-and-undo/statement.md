**Extend the working `Board` so that it takes any kind of piece and can undo and redo moves**, and write the new piece `Camel`. The code in your editor already plays with `Elephant` and `Horse`, but the board itself holds their rules.

Two interfaces are given. `Squares` has `isFree(row, col)`. `Piece` has:

- `letter()`: a small letter.
- `reaches(squares, fromRow, fromCol, toRow, toCol)`: whether this piece can go there. The two squares are always different. The piece does not ask who stands on the target.
- `after(fromRow, fromCol, toRow, toCol)`: the piece that stands on the target once this move is made. Most pieces return themselves.

The pieces:

- `Elephant()`, letter `e`: any distance along a row or a column, when all squares between are free.
- `Horse()`, letter `h`: two squares one way and one square across, over anything.
- `Camel()`, new, letter `c`: one square in any of the 8 directions. **Once in its life** it may instead leap exactly three squares along a row or a column, over anything.

`Board(size)` is a `Squares`, empty at first, with rows and columns from 0. White moves first, then the sides take turns.

- `place(row, col, side, piece)` puts a piece down; `false` when the square is taken. All pieces are placed before the first move.
- `at(row, col)` returns the piece's letter, a capital for white, or `.` when free.
- `move(fromRow, fromCol, toRow, toCol)` returns the first word that fits: `empty` (no piece there), `turn` (a piece of the other side), `own` (the target holds your own side's piece, also the same square), `no` (the piece cannot go there). Otherwise the move is made: `took` when a piece was taken, else `ok`.
- `undo()`, new, takes back the last move, `redo()`, new, makes the last undone move again. They return `false` when there is none. **Everything** is as it was: squares, turn, taken pieces and the camel's leap. A made move ends all redo; a refused one does not.
- `taken(side)`, new: the letters of the pieces that this side has taken, in order.

The program has a piece of its own, `Runner`, which gets tired.

In Python the first method is `is_free`.
