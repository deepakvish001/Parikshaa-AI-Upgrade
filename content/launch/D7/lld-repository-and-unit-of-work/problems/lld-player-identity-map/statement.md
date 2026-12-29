**Write the class `PlayerRepository`**, which reads kabaddi players from a table and hands out **one single object for each record**, however often and by whichever way the player is asked for.

Given are two classes and an interface:

- `Row` is what the table holds: `id`, `team`, `points`.
- `Player(id, team, points)` is the object that the program works with. Its `points` may change.
- `PlayerTable` is the table that the program hands in. `rowById(id)` returns the row, or nothing when there is none. `rowsOfTeam(team)` returns a list of rows, ids in alphabetical order.

Your class:

- `PlayerRepository(table)` starts with no players loaded.
- `byId(id)` returns the player, or nothing when the table has no such row. For a player that is already loaded it does **not** ask the table.
- `ofTeam(team)` asks `rowsOfTeam` every time and returns the players in the order of the rows.
- `forget()` drops all loaded players. After it, every player is read afresh and is a new object.

**A loaded player wins over the table.** The program changes `points` on a player and does not write it back; another program may change the row meanwhile. As long as the player is loaded, both methods return the same object with the program's points. A player loaded by either method counts as loaded for the other.

**An id that was not found is not remembered**: the row may be added later, so the next `byId` asks the table again.

There may be two repositories on one table. Each has its own objects.

"Nothing" is `None` in Python, `null` in Java and JavaScript; in C++ an empty `optional<Row>` for a row and `nullptr` for a player, because players are `shared_ptr<Player>`. In Python the methods are `row_by_id`, `rows_of_team`, `by_id`, `of_team` and `forget`.
