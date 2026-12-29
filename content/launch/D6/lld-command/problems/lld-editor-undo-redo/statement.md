**Write the classes `Insert`, `Erase` and `Editor`**, so that every edit can be undone and done again.

Given are the interface `Command` with `run(page)` and `undo(page)`, and the class `Page`:

- `text()` returns the text.
- `insert(at, text)` puts `text` before position `at` (positions count from 0) and returns the position where it went. If `at` is past the end, that is the end.
- `remove(at, count)` takes out up to `count` characters from `at` on and returns them. Past the end there are none.

You write:

- `Insert(at, text)` and `Erase(at, count)`: commands. `run` makes the edit on the page, and `undo` brings back the text from before it.
- `Editor(page, limit)`:
  - `run(command)` runs the command on the page and remembers it. Commands that wait for a redo are forgotten.
  - `undo()` undoes the latest remembered command and returns `true`, or `false` when there is none.
  - `redo()` runs the command undone last once more and returns `true`, or `false` when none waits. It can be undone again.

The editor remembers the latest `limit` commands for undo; an older one is forgotten and its edit stays. An edit that changed nothing counts too.

The program has a command of its own, `Paint`. It changes the colour of the paper, which your editor cannot see. Only its own `run` and `undo` can do that.
