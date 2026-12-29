**Write four chess pieces and a `Board`** that allows a move only when the mover's own king is not under attack after it.

`Squares` and `Piece` are given. `reaches(squares, row, col, toRow, toCol)` says whether a piece could go from one square to another, kings aside. The board passes itself as `squares`, asks only about two different squares on the board, and checks itself who stands on the second.

- `King(side)`: one step in any of 8 directions. Its `isKing()` is true.
- `Rook(side)`: along a row or column; `Bishop(side)`: along a diagonal. Every square between must be empty.
- `Knight(side)`: two squares one way and one the other; it jumps.

`Board(size)` is empty, with rows and columns from `0` to `size - 1`:

- `isEmpty(row, col)`: true when no piece stands there.
- `place(piece, row, col)`: true when placed; false, with no change, when the square is outside or taken, or when it is a second king for that side.
- `move(side, row, col, toRow, toCol)` returns the first word that fits:
  - `empty`: no piece on the first square, or it is outside
  - `not-yours`: the piece is the other side's
  - `cannot`: the second square is outside, is the same square, holds a piece of `side` or any king, or is not reached
  - `king-open`: the king of `side` would be under attack; nothing changes
  - `took` when a piece was taken off, otherwise `moved`
- `movesFrom(row, col)`: the squares where `move` would succeed for the piece there, as texts like `2.0` (row, dot, column), by row, then column. No piece: an empty list.
- `state(side)`: `check` when its king is under attack and `safe` when not. If the side has no move at all: `mate` and `stuck`.

A king is under attack when a piece of the other side reaches its square, even a piece that may not move itself. A side without a king is never under attack. The board keeps no turns.

The program has its own piece, `Scout`. Python names: `is_king`, `is_empty` and `moves_from`.
