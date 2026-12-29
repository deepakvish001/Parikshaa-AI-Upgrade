**Write the classes `Nearest` and `Game`**, a game of noughts and crosses on a board of any size, in which any player can be replaced at any time.

The board has `size` rows of `size` cells. The cells are numbered from `0`, row by row. The interface `Player` is given. It has one method, `choose(cells)`: it gets a list of all the cells, `.` for an empty one and otherwise the mark on it, and returns the number of the cell it wants.

- `Nearest(target)` is a player. It chooses the empty cell whose number is nearest to `target`; of two equally near, the smaller number.
- `Game(size, need, marks)`: `marks` is the list of marks, 2 to 4 of them. They take turns in this order, again and again. The board starts empty and no mark has a player.
  - `seat(mark, player)` lets this player play the mark from now on, in place of the one before.
  - `step()` plays one turn and returns a word. The **first** line that fits counts:
    - `over`: the game has already ended
    - `nobody`: the mark whose turn it is has no player
    - `refused`: the player chose a taken cell, or a number that is not on the board
    - `win`: the mark now has `need` or more cells in one unbroken line: a row, a column or a diagonal of either direction
    - `draw`: the board is full
    - `ok`: the game goes on
  - `turn()` returns the mark whose turn it is, or `-` when the game has ended.
  - `winner()` returns the winning mark, or `-`.
  - `rows()` returns the board as a list of `size` texts, top row first.

After `nobody` and `refused` nothing changes, and it is still the turn of the same mark. A step asks one player once; `over` and `nobody` ask no one.

The program has players of its own. One of them scribbles over the list it is given. The board must not notice. Several games may run side by side.
