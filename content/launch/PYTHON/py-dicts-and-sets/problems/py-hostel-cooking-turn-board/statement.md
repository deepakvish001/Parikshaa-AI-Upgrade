Apply changes to a duty board kept as a dictionary from name to duty points, where the order of the keys matters.

**Write two functions.**

`apply_change(board, change)` gets a change as a list of words:
- `["set", name, points]`: give `name` these points. A name already on the board keeps its place. A new name goes to the end.
- `["drop", name]`: take `name` off the board. If it is not there, do nothing.
- `["last", name]`: move `name` to the end, with the same points. If it is not there, do nothing.

`board_lines(board)` returns a list of strings, one for each name in board order, written as `name=points`.

`points` arrives as an `int`. The program calls `apply_change` for every change, and for the word `show` it prints your lines joined by spaces.
