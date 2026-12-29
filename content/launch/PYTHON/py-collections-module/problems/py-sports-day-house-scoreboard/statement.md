Total the sports day points of each house in each event. Each entry is `house event points`; a house can also lose points as a penalty.

**Write two functions.**
- `build_board(entries)`: `entries` is a list of `(house, event, points)`. **Return a two-level mapping** `board[house][event]` = total points of that house in that event. A total that comes to `0` stays on the board.
- `points_of(board, house, event)`: return that total, or `0` if this house never had an entry for this event.

**Asking must not add anything to the board.** The program prints the whole board, your answers to the questions, then the whole board again.
