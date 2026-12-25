A film set builds square dance floors. A floor of side `x` uses `x · x` tiles. The set manager also orders spare tiles: `k` spares for every unit of `s(x)`, where `s(x)` is the sum of the digits of `x` (for example `s(207) = 9`). So the order for side `x` has `x · x + k · s(x)` tiles.

Only the old order sheets are left. **For each sheet with `n` tiles and spare rate `k`, find the smallest side `x ≥ 1` whose order is exactly `n` tiles, or `-1` if there is none.**

Write the function `floorSide(n, k)` (in Python and C: `floor_side`) that returns this side.
