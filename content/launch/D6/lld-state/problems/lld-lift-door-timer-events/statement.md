**Write the class `LiftDoor(motor, timer, travel, hold)`**, the controller of a lift door. It only reacts to events.

Two interfaces are given, and the door gets both from outside:

- `Motor` has `open()`, `close()` and `stop()`.
- `Timer` has `after(seconds)`. It returns a number, new each time. When the seconds are over, the program calls `timeUp(number)` of the door. **A timer cannot be cancelled**, so `timeUp` also comes for timers the door no longer waits for. It must ignore those.

The events are `call()` (open button), `close()` (close button), `block()` and `clear()` (somebody steps into the sensor's beam, and out of it), `reset()` and `timeUp(number)`. `state()` returns the state's name. The door starts in `closed`, with a clear beam and no call to the motor.

- `closed`: `call` starts opening.
- `opening`: on entering, `motor.open()` and a timer of `travel`. When it ends, `motor.stop()`; then the state is `held` if the beam is blocked, otherwise `open`.
- `open`: on entering, a timer of `hold`. `call` starts a new timer of `hold` in place of the old one. `close`, or the end of the timer, starts closing. `block` leads to `held`.
- `held`: waits without a timer. `clear` leads to `open`.
- `closing`: on entering, `motor.close()` and a timer of `travel`. When it ends, `motor.stop()`, and the state is `closed`. `call` or `block` starts opening again.
- `alarm`: when `block` has interrupted closing for the third time since the door was last `closed` or reset, the opening that follows ends in `alarm`, after `motor.stop()`, and not in `open` or `held`. There only `reset` works: the count is 0 again, and the state is `held` if the beam is blocked, otherwise `open`.

An event that a state does not name changes neither the state nor the count, and calls neither motor nor timer. But the door always knows whether the beam is blocked, whatever its state. Many doors work at once.

In Python the method is `time_up`.
