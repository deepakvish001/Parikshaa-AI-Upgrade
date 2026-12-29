Count the pulses at a transformer at a given minute.

- `n` transformers; transformer `i` has one outgoing line, to `to[i]` (maybe itself).
- At minute `0` one pulse starts at **every** transformer. Each minute every pulse moves along the line of its transformer.
- Pulses do not disturb each other; many may be at one transformer.

You get `q` questions. **For each pair `v`, `k`, tell how many pulses are at transformer `v` at minute `k`.**

Write the function `countPulses(n, to, vs, ks)` (in Python and C: `count_pulses`) that returns one answer for each question, in order.
