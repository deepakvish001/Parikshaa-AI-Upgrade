The board has `n` transformers. Transformer `i` has one outgoing signal line, to transformer `to[i]` (it may be `i` itself).

At minute `0` one test pulse starts at **every** transformer. Each minute, every pulse moves along the line of the transformer it is on. Pulses do not disturb each other, and many may be at one transformer together.

You get `q` questions. **For each pair `v`, `k`, tell how many pulses are at transformer `v` at minute `k`.**

Write the function `countPulses(n, to, vs, ks)` (in Python and C: `count_pulses`) that returns one answer for each question, in order.
