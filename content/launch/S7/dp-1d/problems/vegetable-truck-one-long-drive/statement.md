Gurpreet drives a truck of vegetables to the city market. The road has stops numbered `0` to `n`. He starts at stop `0`, and the market is at stop `n`.

A normal drive takes him forward by `1` to `k` stops, and then he must halt. **Only once in the whole trip**, with strong tea, he may make one long drive of `1` to `m` stops instead. Halting at stop `i` costs `fee[i]` rupees. A stop with `fee[i] = -1` is closed and he cannot halt there.

**Find the smallest total fee to halt at stop `n`.** If he cannot get there, the answer is `-1`.

Write the function `cheapestDrive(fee, k, m)` (in Python and C: `cheapest_drive`), where `fee` holds the fees of stops `1` to `n`, that returns this total.
