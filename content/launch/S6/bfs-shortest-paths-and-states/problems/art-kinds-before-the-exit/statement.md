**Find the fewest doors to walk through from room `1` to room `n` while seeing at least `k` different kinds of art.** Any `k` kinds will do. If it cannot be done, the answer is `-1`.

- There are `n` rooms and `m` doors. Each door joins two rooms in both directions.
- Room `i` shows art of kind `kind[i]`, a number from `1` to `8`, or has no art (`0`).
- You see the art of every room you stand in, including room `1` and room `n`.
- Rooms and doors may be used many times. You may walk through room `n` before leaving.

Write `fewestDoors(n, doors, kind, k)` (in Python and C: `fewest_doors`) that returns this number.
