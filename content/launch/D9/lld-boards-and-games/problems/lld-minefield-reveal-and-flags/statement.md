**Write `AllAround`, `Sides` and `MineBoard`**, the engine of a mine game: open cells, set flags, win or lose.

Two interfaces are given. `Neighbours`: `near(row, col)` returns the cells near a cell, also those outside the board, which your board must skip. `Watcher` is told `opened(cells)` and `ended(state)`.

- `AllAround()`: the 8 cells around. `Sides()`: the 4 cells that share a side.

`MineBoard(rows, cols, mines, neighbours)`: `mines` is a list of cells (row, column). All cells start closed. The **number** of a cell is how many cells near it hold a mine.

- `reveal(row, col)` returns the first word that fits:
  - `over`: the game has ended; `outside`: no such cell; `open`: already open; `flagged`: it has a flag
  - `boom`: it is a mine. It opens and the game is lost.
  - `safe`: it opens. **When a cell without a mine opens and its number is 0, every closed cell near it without a flag opens too**, and so on.
- `flag(row, col)`: `over`, `outside` or `open` as above. Otherwise it puts a flag there (`set`) or takes it off (`removed`).
- `revealAround(row, col)`: `over` or `outside` as above. `wait` when the cell is closed, or the flags near it are not exactly as many as its number, or no closed cell without a flag is near it. Otherwise it opens all those cells by the rule above and returns `boom` if a mine was among them, else `safe`.
- `state()`: `lost` when a mine is open, `won` when every cell without a mine is open, else `playing`. Flags do not matter.
- `minesLeft()`: mines minus flags; it may be below 0.
- `show()`: one text for each row: `F` for a flag, `#` for another closed cell, `*` for an open mine, else the number.
- `addWatcher(watcher)`: after a call that opened cells, every watcher is told once, in the order of adding: `opened` with how many cells this call opened. Then, if the game has ended, all are told `ended` with the state. **A watcher may ask the board, so the board must be up to date by then.**

The program has neighbours and watchers of its own. Python names: `reveal_around`, `mines_left` and `add_watcher`.
