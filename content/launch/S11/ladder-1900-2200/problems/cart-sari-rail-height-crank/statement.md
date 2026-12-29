**Find the smallest total effort to take a sari cart from stall `1` to stall `n`.** If it cannot get there, return `-1`.

There are `n` stalls and `m` **two-way** lanes. The saris hang on a rail, and a crank moves the rail up or down.

- Lane `i` joins stalls `a[i]` and `b[i]`, takes `len[i]` effort to walk, and can be used only with the rail at height exactly `h[i]`.
- Raising the rail by 1 unit costs `up` effort, and lowering it by 1 unit costs `down` effort.
- The crank can be used at any stall.
- Before the first lane, the rail may be set to any height **for free**.

Write the function `cheapestTrip(n, a, b, len, h, up, down)` (in Python and C: `cheapest_trip`) that returns it.
