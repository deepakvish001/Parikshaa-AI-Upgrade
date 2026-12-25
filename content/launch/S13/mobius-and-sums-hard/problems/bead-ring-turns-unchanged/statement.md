Meera keeps bead rings on a round table in her lab. A ring of length `m` has `m` places, numbered `0` to `m - 1` around the table. Each place holds one bead, and there are `k` bead colours. A **pattern** gives a colour to every place, so there are `k^m` patterns of length `m`.

A **turn** by `t` places, with `0 ≤ t < m`, moves the bead of place `i` to place `(i + t) mod m`. The turn is **quiet** for a pattern if every place shows the same colour after it as before. The turn by `0` is always quiet.

Meera takes every length `m` from `1` to `n` and every pattern of that length. For each pattern she writes down how many of its `m` turns are quiet.

**Find the sum of all the numbers she writes, modulo `1000000007`.**

Write the function `quietTurns(n, k)` (in Python and C: `quiet_turns`) that returns this sum.
