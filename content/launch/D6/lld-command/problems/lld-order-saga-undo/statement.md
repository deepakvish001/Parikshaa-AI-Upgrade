**Write the classes `Saga` and `Patient`**, which carry an order through its steps and take the finished ones back when one step fails.

The interface `Step` is given:

- `name()`: the step's name. Two steps may have the same name.
- `act()`: tries to do the step. `true` means done, `false` means nothing happened.
- `undo()`: tries to take a done step back. `true` means taken back, `false` means it failed and may be tried again.

`Patient(step, tries)` is a step too, around another step, with the same name. Its `act()` calls the inner `act()` until one answers `true`, at most `tries` times, and returns whether one did. Its `undo()` does the same with the inner `undo()`.

`Saga()` starts in the state `new`:

- `add(step)` puts a step at the end and returns `true`. When the state is not `new`, it returns `false` and nothing changes.
- `run()` does the steps in order. If all are done, the state is `done`. When a step fails, the later ones are not tried, and the steps done before it are undone once each, the last one first. The failed step is not undone. **An undo that fails does not stop the others.** The state is then `undone`, or `stuck` when at least one undo failed. `run()` returns the state. When the state is not `new`, it only returns the state.
- `cancel()`: in the state `done` it undoes all steps in the same way, with the same two states after it, and returns `true`. In any other state it returns `false` and does nothing.
- `retry()`: in the state `stuck` it tries the undo of each stuck step once more, in the order of `stuck()`. If none is left, the state is `undone`. It returns how many are still stuck, `0` in any other state.
- `state()` returns the state.
- `failedAt()` returns the name of the step whose `act()` failed in `run()`, or `""`.
- `stuck()` returns a new list with the names of the steps that are still stuck: their undo was tried and has not worked yet. They stand in the order in which they were tried. The program empties the list it gets.

In Python the method is `failed_at`.
