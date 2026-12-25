A cricket club keeps a live scoreboard in a `TreeSet`. A better score stands higher: **more runs** first; with equal runs, **fewer balls** first; with both equal, the smaller name (normal `String` order) first.

**Write the record `Score(String name, int runs, int balls)` which implements `Comparable<Score>`, and the class `Board`.** Two players with the same runs and balls must **both** stay on the board, and `compareTo` must give `0` exactly when `equals` is `true`.

- `void put(Score s)`: a player has one score; a new one replaces the old one.
- `boolean remove(String name)`: removes the player; `false` if not on the board.
- `int size()`: number of players.
- `String leader()`: the name at the top, or `-` if the board is empty.
- `String below(String name)`: the name just under this player, or `-` if the player is last or not on the board.
