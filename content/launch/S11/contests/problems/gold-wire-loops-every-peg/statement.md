Goldsmith Ira makes a wall piece on a board with `R` rows and `C` columns. Some cells of the board have a peg (`.`), the others are empty (`#`).

She lays short pieces of gold wire. One piece joins two pegs that are **next to each other** in a row or in a column. Each possible piece has its own price, and each can be used at most once.

The finished piece must be made of **closed loops**: every peg must have **exactly two** wire pieces tied to it. There may be one loop or many.

**Find the smallest total price of the wire, or `-1` if it cannot be done.**

Write the function `cheapestWire(R, C, board, across, down)` (in Python and C: `cheapest_wire`) that returns this price. `across[r][c]` is the price of the piece from cell `(r, c)` to cell `(r, c+1)`, and `down[r][c]` from `(r, c)` to `(r+1, c)`.
