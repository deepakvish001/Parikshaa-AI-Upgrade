For every cave `v`, find the smallest pressure with which all `n` drills work if the compressor stands in `v`.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from, so there is exactly one route between any two caves.
- Every cave has one drill, and each drill has its own hose from the single compressor.
- The drill in cave `i` needs a pressure of `a_i` at its own end of the hose.
- Its hose loses `b_i` of pressure **for each tunnel** it passes.
- So with the compressor in `v` and `d` tunnels between `v` and `i`, the drill in cave `i` works only if the compressor gives at least `a_i + b_i · d`.
- The compressor gives the same pressure to all hoses. The drill in cave `v` itself has `d = 0`.

**Return that smallest pressure for every cave.**

Write `pressureNeeded(n, p, a, b)` (in Python and C: `pressure_needed`) that returns the answers for the caves `1, 2, ..., n`.
