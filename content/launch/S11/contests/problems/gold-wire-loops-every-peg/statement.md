**Find the smallest total price of wire that puts every peg of an `R` by `C` board on closed loops, or `-1` if it cannot be done.**

- A cell has a peg (`.`) or is empty (`#`).
- A wire piece joins two pegs that are **next to each other** in a row or column. Each piece has its own price and can be used at most once.
- Every peg must have **exactly two** wire pieces tied to it. There may be one loop or many.

Write the function `cheapestWire(R, C, board, across, down)` (in Python and C: `cheapest_wire`) that returns this price. `across[r][c]` is the price of the piece from cell `(r, c)` to cell `(r, c+1)`, and `down[r][c]` from `(r, c)` to `(r+1, c)`.
