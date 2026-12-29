For each test, find how far a pulse with limited energy travels.

- `n` transformers. Transformer `i` has one outgoing line to `to[i]` (maybe itself); using it costs `w[i]` units. It also holds a battery of `b[i]` units (maybe 0).
- A pulse starts at `s` with `e` units.
- The **first** time it is at a transformer (the start too), it adds `b[i]`. A battery is taken only once.
- Then, if its energy is at least `w[i]`, it spends `w[i]` and moves to `to[i]`. Otherwise it stops for ever.
- Each test is separate, with all batteries back.

**For each of `q` tests, find how many lines the pulse travels and at which transformer it stops.**

Write the function `runPulses(n, to, w, b, ss, es)` (in Python and C: `run_pulses`) that returns these two numbers for every test, in order.
