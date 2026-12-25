A college festival runs games all day, and a big board shows the scores. Among players with the same score, the one who **reached that score first** stands first.

**Write the class `Board`** with these methods:

- `void add(String name, int points)`: `points` are added to the player's total (they may be negative). A new name starts with total 0 and joins the board. If `points` is 0 for a player already on the board, nothing changes, not even the order.
- `void remove(String name)`: the player leaves. Ignore an unknown name.
- `String top()`: `"score count first"` for the highest score on the board: that score, how many players have it, and who stands first among them. `"none"` if the board is empty.
- `String above(String name)`: look at the nearest score **strictly higher** than this player's, and return `"first score"`. Return `"none"` if there is no higher score or the name is not on the board.
