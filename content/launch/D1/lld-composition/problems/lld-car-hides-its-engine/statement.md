**Write the classes `PetrolEngine`, `Gearbox` and `Car`**, so that a driver only ever talks to the car.

The interface `Engine` is given: `start()`, `stop()`, `isRunning()`, and `pull(km, gear)`, which does the work and returns the fuel used.

- `PetrolEngine(perKm)` is stopped at first. `pull` returns `km` × `perKm`, and twice that in gear `1`.
- `Gearbox(top)` begins in gear `0`. `gear()` returns the gear. `up()` goes one gear up, false in gear `top`. `down()` goes one gear down, false in gear `0`. `neutral()` goes to gear `0` at once.

`Car(engine, top)` gets its engine and makes its own gearbox:

- `start()`: starts the engine if it is not running and the gear is `0`.
- `stop()`: if the engine runs, stops it and puts the gear to `0`.
- `shiftUp()`: one gear up, only while the engine runs. `shiftDown()`: one gear down, also with a stopped engine.
- `drive(km)`: if the engine runs and the gear is not `0`, the engine pulls, and its fuel is returned. Otherwise returns `0`.
- `changeEngine(engine)`: puts another engine in, only while the old one is not running. The gear stays.
- `isRunning()`, `gear()`, and `fuelUsed()`: the fuel of all drives of this car, with all its engines.

`start`, `stop`, the two shifts and `changeEngine` return true when done. When refused they return false and nothing changes. **A refused call, or a drive that returns `0` for these reasons, must not call `start`, `stop` or `pull` of the engine.** The program counts these calls.

The program also has an engine of its own that **stops by itself** while it pulls. The gear then stays as it is.

In Python the methods are `is_running`, `shift_up`, `shift_down`, `change_engine` and `fuel_used`.
