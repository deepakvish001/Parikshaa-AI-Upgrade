Write the class `Board` for game scores. Among equal scores, whoever **reached that score first** stands first.

- `void add(String name, int points)`: add `points` (may be negative) to the player's total. A new name starts at 0 and joins. If `points` is 0 for a player already on the board, nothing changes, not even the order.
- `void remove(String name)`: the player leaves; ignore an unknown name.
- `String top()`: `"score count first"`: the highest score, how many players have it, and who stands first among them. `"none"` if empty.
- `String above(String name)`: for the nearest score **strictly higher** than this player's, return `"first score"`. `"none"` if there is no higher score or the name is not on the board.
