Track how many full rows, columns and diagonals each of two teams holds as flags are placed and lifted.

Two teams, `1` and `2`, play on an `n × n` grid. A **line** is a full row, a full column or one of the two long diagonals. A team **holds** a line when every square of it has that team's flag.

- `place(row, col, team)`: put the team's flag on the square. A flag already there is taken away first. Return how many lines `team` holds now.
- `lift(row, col)`: take away the flag from the square, if any. Return how many held lines were **broken** by this.

**Write the class `FlagGround`** with the constructor `FlagGround(n)` and these two methods. A call must not read through whole rows or columns. In C the constructor is `ground_new`.
