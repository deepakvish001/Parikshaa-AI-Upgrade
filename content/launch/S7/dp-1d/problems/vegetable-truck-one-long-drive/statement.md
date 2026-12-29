Drive from stop `0` to stop `n` with the smallest total halting fee.

- A normal drive goes forward `1` to `k` stops, then you must halt.
- **Only once in the whole trip** you may instead make one long drive of `1` to `m` stops.
- Halting at stop `i` costs `fee[i]` rupees.
- A stop with `fee[i] = -1` is closed, and you cannot halt there.

**Return the smallest total fee to halt at stop `n`. If you cannot get there, the answer is `-1`.**

Write the function `cheapestDrive(fee, k, m)` (in Python and C: `cheapest_drive`), where `fee` holds the fees of stops `1` to `n`, that returns this total.
