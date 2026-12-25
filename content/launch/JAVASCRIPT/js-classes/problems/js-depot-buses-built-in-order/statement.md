A bus depot writes a diary. **Write `Vehicle`, `Bus extends Vehicle` and `SleeperBus extends Bus`.** The arguments are `(name, log)`, `(name, seats, log)` and `(name, seats, berths, log)`; `log(text)` writes one diary line. `name`, `seats`, `berths` and `serial` are public properties.

`label()` returns: for `Vehicle` the name; for `Bus` its parent's label, then ` seats=S`; for `SleeperBus` its parent's label, then ` berths=B`. A value **not yet stored on the object** shows as `?`.

Building, in every constructor:
1. First write `enter Vehicle`, `enter Bus` or `enter SleeperBus`, then build the parent.
2. `Vehicle` takes the next `serial` (1, 2, …), stores the name and writes `Vehicle #N ready: LABEL`, using `label()`.
3. `Bus` and `SleeperBus` write `Bus fields` or `SleeperBus fields` at the moment their own class fields are set up.
4. Then `Bus` throws `Error("no seats")` if `seats < 1`, `SleeperBus` throws `Error("no berths")` if `berths < 1`. Else it stores the value and writes `Bus ready: LABEL` or `SleeperBus ready: LABEL`.

`start()`: `Vehicle` writes `engine on`. `Bus` does its parent's start, then writes `doors closed`. `SleeperBus` writes `lights dimmed`, does its parent's start, then writes `curtains drawn`. `Bus` also has `grow(k)`, which adds `k` seats.
