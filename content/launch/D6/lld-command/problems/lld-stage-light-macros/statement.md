**Write the classes `SetLevel` and `Macro`**, so that many commands can be run and undone like a single one.

Given are the interface `Command` with `run()` and `undo()`, and the class `Board` for the lamps of a stage: `get(lamp)` returns a lamp's level (`0` at first), and `set(lamp, level)` changes it.

- `SetLevel(board, lamp, level)`: a command. `run()` sets the lamp to `level`. `undo()` sets it back to the level it had just before that run.
- `Macro()`: a command too, empty at first.
  - `add(command)` puts a command at the end. It may be any command, also another macro.
  - `run()` runs its commands in the order of adding.
  - `undo()` undoes the commands which its latest run ran, the last one first. Commands added after that run are left alone.

For both classes:

- **The same object may be run many times.** Each `undo()` takes back the latest run that is not undone yet, so two runs need two undos.
- An `undo()` with no such run does nothing.

A macro inside a macro stays one object: what is added to it later is also run by the outer macro from then on.

The program has a command of its own, `Say`. It writes its word into a diary in `run()`, and `un-` with the word in `undo()`.
