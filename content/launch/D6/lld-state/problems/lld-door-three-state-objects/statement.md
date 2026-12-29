**Write the classes `OpenState`, `ClosedState`, `LockedState` and `Door`**, so that a door asks its state what may happen next.

The class `DoorState` is given. It has `name()` and four actions: `open()`, `close()`, `lock()`, `unlock()`. An action returns **the state the door goes to**, or nothing (`null`, in Python `None`, in C++ `nullptr`) when it is refused. Every action is refused unless a class says otherwise, so your classes write only what they allow:

- `OpenState()`: its name is `open`. `close()` leads to closed.
- `ClosedState()`: its name is `closed`. `open()` leads to open, `lock()` leads to locked.
- `LockedState()`: its name is `locked`. `unlock()` leads to closed.

`Door(start)` begins in the state object `start` and has five methods:

- `open()`, `close()`, `lock()`, `unlock()`: ask the present state once. If it gives a new state, the door takes it and returns `true`. If the action is refused, the door keeps its state and returns `false`.
- `state()` returns the name of the present state.

Many doors are in use at once, each with its own state.

The program has a fourth state of its own, `JammedState(pulls)`. It counts how often `open()` is called on it, refuses the first ones, and opens at pull number `pulls`. So `Door` must work with a state it has never heard of.
