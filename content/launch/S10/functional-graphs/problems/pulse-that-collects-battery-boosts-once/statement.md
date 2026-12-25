The board has `n` transformers. Transformer `i` has one outgoing line, to transformer `to[i]` (it may be `i` itself). Sending a signal along this line uses `w[i]` units of energy. Transformer `i` also holds a spare battery with `b[i]` units (possibly 0).

A test pulse starts at transformer `s` with `e` units of energy. It follows these rules:

- The **first** time the pulse is at a transformer, it takes that battery and adds `b[i]` to its energy. This includes the start. A battery can be taken only once.
- Then, if its energy is at least `w[i]`, it spends `w[i]` and moves to `to[i]`. Otherwise it stops there for ever.

Each pulse is a separate test, with all batteries in place again.

**For each of `q` tests, find how many lines the pulse travels and at which transformer it stops.**

Write the function `runPulses(n, to, w, b, ss, es)` (in Python and C: `run_pulses`) that returns these two numbers for every test, in order.
