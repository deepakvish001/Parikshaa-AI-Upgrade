A square floor of side `x` uses `x · x` tiles, plus `k` spare tiles for every unit of `s(x)`, where `s(x)` is the sum of the digits of `x` (`s(207) = 9`). So the order for side `x` has `x · x + k · s(x)` tiles.

**For each order of `n` tiles with spare rate `k`, find the smallest side `x ≥ 1` whose order is exactly `n` tiles, or `-1` if there is none.**

Write the function `floorSide(n, k)` (in Python and C: `floor_side`) that returns this side.
