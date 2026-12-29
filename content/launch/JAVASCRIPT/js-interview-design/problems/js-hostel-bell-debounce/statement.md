**Write the function `debounce(fn, wait, clock)`.** It returns a new function `bell`, which rings only **after the pressing stops**:

- `bell(name)` asks for a ring. `fn(name)` is called once, when `wait` milliseconds have passed with no newer call of `bell`, with the `name` of the **last** call.
- `bell.cancel()` drops the waiting ring, if there is one.
- `bell.flush()` makes the waiting ring happen right now, if there is one. After that nothing is waiting.

Do not use the real `setTimeout`. `clock.setTimeout(f, ms)` returns an id, and `clock.clearTimeout(id)` removes that timer. Every bell from `debounce` works on its own.

The program around your function makes one bell for each of the `m` buttons and moves the clock. A ring that is due at time `T` happens before anything else done at time `T`. After the last event the clock runs until no timer is left.
