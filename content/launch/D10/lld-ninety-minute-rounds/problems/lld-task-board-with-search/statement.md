**Write the classes `Task`, `HasWord`, `InColumn`, `Both` and `TaskBoard`** for a team that moves its tasks from column to column.

The interface `Filter` is given. Its one method `matches(task)` says whether a task belongs to a search. The program has a filter of its own, `Longer`, and keeps its filters for many searches.

- `Task` is made by your board. It has `id()`, `title()` and `column()`, the name of the column it is in now.
- `HasWord(word)`: `word` is one of the words of the title, the whole word.
- `InColumn(column)`: the task is in that column now.
- `Both(first, second)`: both filters match. They may be any filters.
- `TaskBoard()` starts without columns.
  - `addColumn(name, limit)`: true, or false when the name is there.
  - `setLimit(name, limit)`: false for an unknown column. When the column already holds more tasks, all of them stay.
  - `add(id, column, title)`: the task comes to the end of the column. False when the id is there, the column is unknown, or the column is full: it holds `limit` tasks or more.
  - `move(id, column)`: the task goes to the end of another column. False when the task or the column is unknown, the task is already in that column, or the column is full.
  - `tasks(column)`: the ids in the column, in their order. Empty when unknown.
  - `history(id)`: the names of all the columns the task has been in, oldest first, the present one last. Empty when unknown.
  - `search(filter)`: the ids of all matching tasks, in the order of adding to the board.

A refused call changes nothing. The program writes into every list that it gets; the board must not notice.

In Python the methods are `add_column` and `set_limit`; the others keep their names.
