The gate of a shop greets people through a speaker. When many come together, the speaker must not talk without a break.

**Write `throttle(fn, wait, clock)`.** It returns a function `gate`. You get the time only through `clock`: `clock.now()`, `clock.setTimeout(f, ms)` which returns an id, and `clock.clearTimeout(id)`.

- A call of `gate` while no window is open runs `fn` **at once** and opens a window of `wait` ms.
- A call inside an open window does not run `fn`. It is remembered, and it replaces the call remembered before.
- When a window ends and a call is remembered, `fn` runs then with that call's arguments and `this`, and a **new window** opens. With nothing remembered, no window stays open.
- `gate.flush()`: if a call is remembered, run it now, close the old window and open a new one. Otherwise do nothing.
- `gate.cancel()`: forget the remembered call and close the window.

`fn` must get the same `this` and arguments as the call of `gate`. A timer due at time `T` fires before anything else that happens at `T`.
