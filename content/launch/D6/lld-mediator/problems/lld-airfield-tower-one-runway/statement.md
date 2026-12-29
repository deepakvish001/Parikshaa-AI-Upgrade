**Write the classes `Plane` and `ControlTower`**: one runway, and the planes wait for it in order of need, not of coming.

Two interfaces are given. `Aircraft` has `name()`, `need()` (a larger number is more urgent) and `onCleared()`, which the tower calls when it gives the runway. `Tower` has `request`, `release` and `cancel`.

`ControlTower()` is a `Tower`:

- `request(aircraft)`: `"again"` when this name is waiting or has the runway. If the runway is free, the aircraft gets it: `"cleared"`. Otherwise it waits: `"wait"`.
- `release(name)`: `false` when this name does not have the runway. Otherwise the runway goes to the waiting aircraft whose `need()` is largest **at this moment**; with equal needs, to the one that asked first. Returns `true`.
- `cancel(name)`: takes a waiting aircraft off the list; `false` when it was not waiting.
- `onRunway()`: the name, or `""`.
- `waiting()`: the names in the order in which they would get the runway now.

An aircraft may call the tower **from inside `onCleared()`**, for example to release at once. So the tower must be up to date before it calls.

`Plane(name, fuel, tower)` is an `Aircraft`. Its need is `100 - fuel`, but at least `0`.

- `burn(minutes)` takes that much fuel, down to `0` at the lowest.
- `land()` asks its tower and returns the answer. `leave()` releases the runway, `divert()` cancels; both return what the tower says.
- `state()`: `flying` at first and after a successful `divert`, `waiting` after the answer `wait`, `runway` from `onCleared()` on, `parked` after a successful `leave`. A parked plane may ask again.

The program has an `Aircraft` of its own, `Drone`. In Python: `on_cleared`, `on_runway`.
