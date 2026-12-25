A mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. So there is exactly one route between any two caves.

In every cave works one drill that needs air. The drill in cave `i` needs a pressure of `a_i` at its own end of the hose. All hoses come from one compressor, and each drill has its own hose. Old hoses leak: the hose of the drill in cave `i` loses `b_i` of pressure **for each tunnel** it passes.

So if the compressor stands in cave `v`, and there are `d` tunnels between `v` and `i`, then the drill in cave `i` works only if the compressor gives at least `a_i + b_i · d`. The compressor gives the same pressure to all hoses. The drill in cave `v` itself has `d = 0`.

**For every cave `v`, find the smallest pressure with which all `n` drills work if the compressor stands in `v`.**

Write the function `pressureNeeded(n, p, a, b)` (in Python and C: `pressure_needed`) that returns the answers for the caves `1, 2, ..., n`.
