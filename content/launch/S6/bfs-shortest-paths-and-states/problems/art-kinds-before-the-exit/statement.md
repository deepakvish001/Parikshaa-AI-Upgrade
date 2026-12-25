A museum has `n` rooms and `m` doors. Each door joins two rooms in both directions. Room `i` shows art of kind `kind[i]`, a number from `1` to `8`, or has no art (`0`).

Meena enters at room `1` and leaves from room `n`. For her school project she must see **at least `k` different kinds** of art. She sees the art of every room she stands in, including room `1` and room `n`. She may visit rooms and use doors many times, and may walk through room `n` before leaving.

**Find the fewest doors she has to walk through.** Any `k` kinds will do. If it cannot be done, the answer is `-1`.

Write the function `fewestDoors(n, doors, kind, k)` (in Python and C: `fewest_doors`) that returns this number.
