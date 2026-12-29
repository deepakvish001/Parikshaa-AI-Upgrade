**Write the classes `LookBook` and `Board`** for a board game in which many pieces share one painted look, while each piece has its own square.

Given: a `Look` has the fields `kind` and `colour` and the method `draw(square)`, which returns a text like `red-guard@5`. An `Artist` has the method `paint(kind, colour)`, which makes a new `Look` and writes it down.

- `LookBook(artist)`: `look(kind, colour)` returns the one look of this pair. The artist paints it only when it is asked for the first time.
- `Board(book)` starts empty. Boards may share a book.
  - `place(id, kind, colour, square)` returns false when a piece with this `id` stands on this board or the square is taken. Otherwise it puts the piece there and returns true.
  - `move(id, square)` returns a text: `nobody` when the piece is not on the board; `blocked` when the square holds a piece of its own colour, itself included; `took x` when it holds piece `x` of another colour, which leaves the board; otherwise `moved`.
  - `promote(id, kind)` gives **this one piece** a new kind and returns true, or false when it is not on the board. Colour and square stay. All other pieces keep their looks.
  - `at(square)` returns the id on a square, or `-`.
  - `lookOf(id)` returns the look object of a piece, or nothing (`None`, `null`, `nullptr`) when it is not on the board.

A call that is refused must not make the artist paint. An id that left the board may be placed again.

In Python `lookOf` is `look_of`.
