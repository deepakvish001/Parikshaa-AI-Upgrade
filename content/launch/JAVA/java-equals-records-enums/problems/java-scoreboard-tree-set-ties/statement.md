Write the record `Score(String name, int runs, int balls)` implementing `Comparable<Score>`, and the class `Board`, a live scoreboard kept in a `TreeSet`.

A better score stands higher: **more runs** first; equal runs, **fewer balls** first; both equal, the smaller name (normal `String` order) first. Two players with the same runs and balls must **both** stay, and `compareTo` must give `0` exactly when `equals` is `true`.

- `void put(Score s)`: a player has one score; a new one replaces the old.
- `boolean remove(String name)`: remove the player; `false` if not on the board.
- `int size()`: number of players.
- `String leader()`: the name at the top, or `-` if empty.
- `String below(String name)`: the name just under this player, or `-` if last or not on the board.
